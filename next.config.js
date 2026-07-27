/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",

  images: {
    unoptimized: true,
  },

  basePath: "/custom-web",
  assetPrefix: "/custom-web/",
};

module.exports = nextConfig;