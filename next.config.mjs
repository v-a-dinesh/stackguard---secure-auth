/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.stackguard.io',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
