import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /**
     * Interim: imagery is still served from ATI's existing Webflow CDN so the
     * rebuild shows real photography during review. Once the assets are copied
     * into `public/images/`, this whole block can be deleted.
     */
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.prod.website-files.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
