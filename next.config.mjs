/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    domains: ['upload.wikimedia.org', 'via.placeholder.com'],
    unoptimized: true
  },
  experimental: {
    appDir: true
  }
}

export default nextConfig
