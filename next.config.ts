import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repositoryName = "azghin-pixel-portfolio";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: isProd ? `/${repositoryName}` : "",
  assetPrefix: isProd ? `/${repositoryName}/` : "",
};

export default nextConfig;
