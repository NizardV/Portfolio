import type { NextConfig } from "next";
import { REMANENCE_URL } from "./src/lib/remanence";

const nextConfig: NextConfig = {
  // The hub moved to its own site. Temporary (307), so that browsers don't remember it for good.
  async redirects() {
    return [{ source: "/hub/:path*", destination: REMANENCE_URL, permanent: false }];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },

  reactStrictMode: true,

  compiler: {
    // Supprime les warnings d'hydratation non critiques en production
    reactRemoveProperties: process.env.NODE_ENV === "production",
  },

  // experimental: {
  //   Améliore la stabilité SSR/hydratation avec React 18+
  //   reactCompiler: true,
  // },
};

export default nextConfig;
