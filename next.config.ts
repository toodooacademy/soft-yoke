import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client", "bcryptjs"],
  devIndicators: { position: "top-right" },
};

export default nextConfig;
