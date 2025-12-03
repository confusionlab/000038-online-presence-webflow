/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable CSS modules
  reactStrictMode: true,

  // Allow images from Webflow CDN
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.prod.website-files.com",
        port: "",
        pathname: "/**",
      },
    ],
  },

  // Headers for iframe embedding (CORS)
  async headers() {
    return [
      {
        // Apply to all embed routes
        source: "/embed/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "ALLOWALL",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

