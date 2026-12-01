/** @type {import('next').NextConfig} */
const nextConfig = {
  // Images are pre-optimised to WebP by scripts/fetch-images.mjs, so Vercel's
  // Image Optimization quota (5k/mo on Hobby) is never touched.
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
