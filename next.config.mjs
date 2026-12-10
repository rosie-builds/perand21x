/** @type {import('next').NextConfig} */
const basePath = '/perand21x';
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default nextConfig;
