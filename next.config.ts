import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Ink line art needs a higher quality than the default 75 to stay crisp.
    qualities: [85],
  },
};

export default nextConfig;
