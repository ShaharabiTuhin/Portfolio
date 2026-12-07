/** @type {import('next').NextConfig} */
// Lightweight build: the whole site is static — no API routes, no database,
// no server. `next build` emits plain files into `out/`.
const nextConfig = { output: "export", images: { unoptimized: true } };
export default nextConfig;
