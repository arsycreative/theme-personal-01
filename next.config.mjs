/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
    domains: [
      "images.unsplash.com",
      "source.unsplash.com",
      "images.pexels.com",
    ],
  },
};

export default nextConfig;
