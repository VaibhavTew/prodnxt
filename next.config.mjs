const imageCacheSeconds = 24 * 60 * 60;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allows an isolated verification build while the developer's preview is running.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  images: {
    minimumCacheTTL: imageCacheSeconds,
    // Allow logos / workshop images hosted anywhere over https (admin pastes URLs).
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/:directory(partnerships|programs|logos|team)/:asset*",
        headers: [{ key: "Cache-Control", value: `public, max-age=${imageCacheSeconds}` }],
      },
    ];
  },
};

export default nextConfig;
