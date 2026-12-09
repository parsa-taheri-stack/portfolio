/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";
const repoBase = "/portfolio";

const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  ...(isProd && repoBase
    ? {
        basePath: repoBase,
        assetPrefix: repoBase,
      }
    : {}),
};

export default nextConfig;
