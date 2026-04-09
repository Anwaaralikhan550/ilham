const isVercelBuild = process.env.VERCEL === "1";

const distDir =
  process.env.NEXT_DIST_DIR ||
  (isVercelBuild ? ".next" : process.platform === "win32" ? ".next-win" : ".next-wsl");

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir,
  experimental: {
    webpackBuildWorker: false,
  },
};

module.exports = nextConfig;
