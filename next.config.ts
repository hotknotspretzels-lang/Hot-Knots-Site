import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/schedule",
        destination: "/find-the-trailer",
        permanent: true,
      },
      {
        source: "/inquire",
        destination: "/catering",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
