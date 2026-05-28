import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "homologacaogoegrow.com.br",
        pathname: "/oxieto/**",
      },
    ],
  },
};

export default nextConfig;
