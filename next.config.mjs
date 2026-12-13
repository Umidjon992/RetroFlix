/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Отдельная папка для проверочных сборок, чтобы не мешать запущенному `npm run dev`
  distDir: process.env.NEXT_DIST_DIR || ".next",
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
