/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Konva ships browser-oriented ESM/CJS; let Next transpile it for the client bundle.
  transpilePackages: ["konva", "react-konva"],
};

export default nextConfig;
