/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { serverActions: { bodySizeLimit: "40mb" } },
  // Runtime uploads aren't served from public/ by `next start`; fall back to a route.
  async rewrites() {
    return { afterFiles: [{ source: "/uploads/:name", destination: "/media/:name" }] };
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ] }];
  },
};
export default nextConfig;
