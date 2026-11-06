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
        destination: "/#book",
        permanent: true,
      },
      {
        source: "/catering",
        destination: "/#book",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
