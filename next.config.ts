import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  distDir: "build",
  poweredByHeader: false,
  trailingSlash: true,
  // basePath: "/admin",
  images: {
    unoptimized: true,
    // domains: [""],
    // path: "",
  },
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
};

export default nextConfig;
