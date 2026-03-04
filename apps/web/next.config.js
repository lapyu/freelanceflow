/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['shared'],
  experimental: {
    typedRoutes: true,
  },
}

module.exports = nextConfig
