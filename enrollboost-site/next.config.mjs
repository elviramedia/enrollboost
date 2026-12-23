/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The Playbook offer page is a self-contained HTML file in public/playbook.
  // Edit its SETTINGS block to change price, checkout link or webhooks.
  async rewrites() {
    return [
      { source: "/playbook", destination: "/playbook/index.html" },
      { source: "/playbook/thanks", destination: "/playbook/thanks.html" },
    ];
  },
};
export default nextConfig;
