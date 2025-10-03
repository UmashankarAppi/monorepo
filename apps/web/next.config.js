/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@themeshare/ui-theme'],
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  experimental: {
    esmExternals: 'loose',
  },
}

module.exports = nextConfig