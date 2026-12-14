import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Evita que Next genere AGENTS.md automáticamente.
  agentRules: false,
  // Acelera el arranque en desarrollo: evita cargar los miles de iconos de Tabler.
  experimental: {
    agentUpgrade: false,
    optimizePackageImports: ["@tabler/icons-react"],
  },
};

export default nextConfig;
