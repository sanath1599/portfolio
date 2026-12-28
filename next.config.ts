import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // A self-contained server for deploy/Dockerfile. Compression happens in Caddy.
  output: "standalone",
  compress: false,
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
