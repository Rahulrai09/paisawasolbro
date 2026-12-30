# Running the store

The live site takes orders only when all of these are done. Until then products
show "Soon" and checkout says orders are not open.

1. **Products** (`lib/data.ts`): put in the real photo, price, MRP and sizes,
   then set `forSale: true` on that product.
2. **Who ships it** (`lib/fulfilment.ts`): a product ships from our own stock
   unless a supplier is listed for it there.
3. **Delivery charge** (`lib/store.ts`): set `DELIVERY_FEE`. Use 0 for free.
4. **Order database**: run `supabase/migrations/*_orders.sql` on a Supabase
   project, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel
   for Production. The key is secret. Orders appear in the `orders` and
   `order_items` tables.
5. **Payment**: set `CASH_ON_DELIVERY=true` in Vercel to accept cash on
   delivery. Online payment is not connected. A provider is added in
   `lib/checkout.ts`, the order route and the checkout form.

Redeploy after changing a Vercel setting.

Previews and local development run in test mode: every product that isn't
members-only can be bought, and orders are not saved or paid. Set
`STORE_TEST_MODE=0` to turn test mode off there.

Stock is not counted automatically. Remove `forSale` when a product runs out.
