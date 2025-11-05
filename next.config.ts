import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "nrs.harvard.edu",
                pathname: "/urn-3:HUAM:*", // HAM image path pattern
            },
            {
                protocol: "https",
                hostname: "ids.lib.harvard.edu",
                pathname: "/**", // IIIF endpoints (if you use them)
            },
        ],
    },
    compiler: {
        styledComponents: true,
    },
};

export default nextConfig;
