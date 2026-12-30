-- Orders for the store. Only the website's server can read or write them:
-- row level security is on, and there are no policies for anyone else.

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity (start with 1001) unique,
  -- Made in the customer's browser, so a repeated click or retry is one order.
  checkout_key uuid not null unique,
  created_at timestamptz not null default now(),
  status text not null default 'new'
    check (status in ('new', 'confirmed', 'completed', 'cancelled')),
  customer_name text not null,
  phone text not null,
  email text not null,
  address text not null,
  city text not null,
  state text not null,
  pincode text not null,
  subtotal integer not null check (subtotal >= 0),
  delivery_fee integer not null check (delivery_fee >= 0),
  total integer not null check (total = subtotal + delivery_fee),
  payment_method text not null,
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'paid', 'failed', 'refunded'))
);

-- Each item is shipped on its own, by us or by a supplier.
create table public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id text not null,
  name text not null,
  size text,
  quantity integer not null check (quantity > 0),
  unit_price integer not null check (unit_price >= 0),
  fulfilment text not null check (fulfilment in ('own_stock', 'supplier')),
  supplier text,
  shipping_status text not null default 'to_ship'
    check (shipping_status in ('to_ship', 'shipped', 'delivered', 'returned', 'cancelled')),
  tracking_number text,
  check ((fulfilment = 'supplier') = (supplier is not null))
);

create index order_items_order_id_idx on public.order_items (order_id);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;
revoke all on public.orders, public.order_items from anon, authenticated;
grant select, insert, update, delete on public.orders, public.order_items to service_role;

-- Saves an order with its items in one step and returns the customer's receipt.
-- Called again with the same checkout_key, it returns the order already saved.
create function public.place_order(payload jsonb)
returns jsonb
language plpgsql
set search_path = ''
as $$
declare
  saved public.orders;
begin
  insert into public.orders (
    checkout_key, customer_name, phone, email, address, city, state, pincode,
    subtotal, delivery_fee, total, payment_method
  ) values (
    (payload ->> 'checkout_key')::uuid,
    payload -> 'customer' ->> 'name',
    payload -> 'customer' ->> 'phone',
    payload -> 'customer' ->> 'email',
    payload -> 'customer' ->> 'address',
    payload -> 'customer' ->> 'city',
    payload -> 'customer' ->> 'state',
    payload -> 'customer' ->> 'pincode',
    (payload ->> 'subtotal')::integer,
    (payload ->> 'delivery_fee')::integer,
    (payload ->> 'total')::integer,
    payload ->> 'payment_method'
  )
  on conflict (checkout_key) do nothing
  returning * into saved;

  if found then
    insert into public.order_items (
      order_id, product_id, name, size, quantity, unit_price, fulfilment, supplier
    )
    select saved.id, i.product_id, i.name, i.size, i.quantity, i.unit_price,
           i.fulfilment, i.supplier
    from jsonb_to_recordset(payload -> 'items') as i (
      product_id text, name text, size text, quantity integer,
      unit_price integer, fulfilment text, supplier text
    );
  else
    select * into strict saved from public.orders
    where checkout_key = (payload ->> 'checkout_key')::uuid;
  end if;

  return jsonb_build_object(
    'number', saved.number::text,
    'test', false,
    'subtotal', saved.subtotal,
    'delivery_fee', saved.delivery_fee,
    'total', saved.total,
    'payment_method', saved.payment_method,
    'items', (
      select jsonb_agg(jsonb_build_object(
        'product_id', product_id, 'name', name, 'size', size,
        'quantity', quantity, 'unit_price', unit_price
      ) order by id)
      from public.order_items where order_id = saved.id
    )
  );
end;
$$;

revoke execute on function public.place_order(jsonb) from public, anon, authenticated;
grant execute on function public.place_order(jsonb) to service_role;
