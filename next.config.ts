import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow loading the dev server from the LAN IP (e.g. testing on a phone).
  // Without this, Next 16 blocks cross-origin `/_next/*` asset requests with a
  // 403, so the page HTML renders but never hydrates.
  allowedDevOrigins: ["192.168.1.10"],
  // /terms is the terms of use link registered on the Lead CRM's Google consent screen.
  async redirects() {
    return [
      { source: "/terms", destination: "/legal/crm-terms", permanent: true },
      { source: "/fr/terms", destination: "/fr/legal/crm-terms", permanent: true },
    ];
  },
};

export default nextConfig;
