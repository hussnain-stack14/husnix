/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/products/prompix-gallery", destination: "/products/prompt-gallery", permanent: true }];
  },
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
