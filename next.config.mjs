/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/products/almadina-tarpal-house", destination: "/studio-work/almadina-tarpal-house", permanent: true },
      { source: "/products/prompix-gallery", destination: "/products/prompt-gallery", permanent: true },
    ];
  },
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
