/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
    serverActions: {
      bodySizeLimit: '8mb'
    }
  },
  images: {
    remotePatterns: []
  }
};

export default nextConfig;
