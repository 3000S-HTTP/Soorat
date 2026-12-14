/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The studio is entirely client-side (Konva canvas + localStorage), so it
  // exports to a folder of static files that Cloudflare Pages can serve.
  output: "export",
  // Konva ships browser-oriented ESM/CJS; let Next transpile it for the client bundle.
  transpilePackages: ["konva", "react-konva"],
};

export default nextConfig;
