import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    taint: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Ancien domaine : tout le trafic studioxr.one part en 308 vers le
  // domaine canonique, chemin et query conservés (SEO : une seule copie).
  async redirects() {
    return ["studioxr.one", "www.studioxr.one"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://studio.jenial.fr/:path*",
      permanent: true,
    }));
  },
};

export default nextConfig;
