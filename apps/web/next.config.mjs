/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@travelmind/shared"],
  images: {
    domains: ["images.unsplash.com"],
  }
};

export default nextConfig;
