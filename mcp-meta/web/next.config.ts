import type { NextConfig } from "next";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:9876";
const marketplaceUrl = process.env.NEXT_PUBLIC_MARKETPLACE_URL || "http://localhost:5050";
const horizonUrl = process.env.NEXT_PUBLIC_HORIZON_URL || "https://horizon-testnet.stellar.org";
// Social sign-in (lib/cosmos-auth.ts) talks to CosmosPay from the browser,
// and a new test-network wallet is funded through Friendbot.
const cosmosOrigin = new URL(process.env.NEXT_PUBLIC_COSMOS_API || "https://api.cosmospay.lat/cosmos-api").origin;
const friendbotUrl = "https://friendbot.stellar.org";
// La Bóveda (/boveda) reads and calls its contract through Soroban RPC.
const sorobanRpcUrl = process.env.NEXT_PUBLIC_SOROBAN_RPC_URL || "https://soroban-testnet.stellar.org";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              `connect-src 'self' ${apiUrl} ${marketplaceUrl} ${horizonUrl} ${cosmosOrigin} ${friendbotUrl} ${sorobanRpcUrl}`.trim(),
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              // Geist is self-hosted by next/font; these two stay for any
              // stylesheet that still pulls from Google Fonts.
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: https://stellar.creit.tech https://uni.onekey-asset.com",
              // Remotion's Player mounts a silent data: audio element to drive
              // frame timing. Without media-src it falls back to default-src
              // and the player renders a blank frame.
              "media-src 'self' data: blob:",
              "frame-ancestors 'none'",
            ].join("; "),
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
