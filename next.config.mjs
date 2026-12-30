// The store's test mode is on only where no customer shops: Vercel previews and
// local development. STORE_TEST_MODE=0 or 1 overrides it outside production.
const isLive = process.env.VERCEL_ENV === "production";
const testByDefault =
  process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
const testMode =
  !isLive &&
  (process.env.STORE_TEST_MODE
    ? process.env.STORE_TEST_MODE === "1"
    : testByDefault);

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_STORE_TEST_MODE: testMode ? "1" : "0" },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  async redirects() {
    // Pages from before the store, which search engines may still list.
    return [
      {
        source: "/category/:old(clothing|footwear|fragrance|accessories)",
        destination: "/today",
        permanent: false,
      },
      { source: "/platform/:path*", destination: "/today", permanent: false },
    ];
  },
};
export default nextConfig;
