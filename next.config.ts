import type { NextConfig } from "next";
import { RETIRED_INSIGHTS } from "./data/insights";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Retired or merged insights keep their old URLs working (301) for readers and search engines.
  async redirects() {
    return Object.entries(RETIRED_INSIGHTS).map(([slug, destination]) => ({
      source: `/insights/${slug}`,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
