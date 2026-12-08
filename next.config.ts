import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["better-sqlite3"],
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
