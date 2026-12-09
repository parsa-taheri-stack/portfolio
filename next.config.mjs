/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";
const repoBase = ""; // Change to "/your-repo-name" if hosting at username.github.io/your-repo-name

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
