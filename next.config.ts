import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // This project sits inside a workspace that has its own lockfile; pin the
  // Turbopack root to this directory so Next doesn't infer the parent.
  turbopack: {
    root: __dirname,
  },
  compiler: {
    // Enables styled-components SSR support + better debugging labels.
    styledComponents: true,
  },
};

export default nextConfig;
