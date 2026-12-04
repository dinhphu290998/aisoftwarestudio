import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
      },
      {
        protocol: "https",
        hostname: "play-lh.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  headers: async () => [
    {
      source: "/:all*(svg|jpg|png|webp|avif|woff2)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
  ],
  rewrites: async () => ({
    beforeFiles: [
      {
        source: "/ua-marketing-course",
        destination: "/ua-marketing-course/index.html",
      },
      {
        source: "/ua-marketing-course/en",
        destination: "/ua-marketing-course/index.html",
      },
      {
        source: "/ua-marketing-course/vi",
        destination: "/ua-marketing-course/index.html",
      },
    ],
    afterFiles: [],
    fallback: [],
  }),
};

export default nextConfig;
