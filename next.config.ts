import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep tracing inside this checkout when a parent directory has a lockfile.
  outputFileTracingRoot: process.cwd(),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/**",
      },
    ],
  },

  // Keep production builds clean and deterministic.
  poweredByHeader: false,

  // Compress server responses.
  compress: true,

  // Prevent unnecessary source-map generation in production.
  productionBrowserSourceMaps: false,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            // Keep location and device access available to first-party booking flows.
            value: "geolocation=(self), camera=(self), microphone=(self), payment=(self), browsing-topics=()",
          },
          {
            key: "Content-Security-Policy",
            // Keep Next.js hydration, PDF workers, Maps and YouTube working.
            value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'",
          },
          ...(process.env.NODE_ENV === "production"
            ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
            : []),
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, nosnippet" },
        ],
      },
    ];
  },
};

export default nextConfig;
