/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The camera needs permission to be requested by this site.
  async headers() {
    return [{ source: "/(.*)", headers: [{ key: "Permissions-Policy", value: "camera=(self)" }] }];
  },
};
export default nextConfig;
