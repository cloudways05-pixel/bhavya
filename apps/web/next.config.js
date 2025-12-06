/** @type {import('next').NextConfig} */
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.pravatar.cc" },
      { protocol: "https", hostname: "i.imgur.com" },
    ],
  },
  async rewrites() {
    return [
      { source: "/auth/:path*", destination: `${API_BASE}/auth/:path*` },
      { source: "/profiles", destination: `${API_BASE}/profiles` },
      { source: "/profiles/:path*", destination: `${API_BASE}/profiles/:path*` },
      { source: "/messages", destination: `${API_BASE}/messages` },
      { source: "/messages/:path*", destination: `${API_BASE}/messages/:path*` },
      { source: "/conversations/:path*", destination: `${API_BASE}/conversations/:path*` },
      { source: "/search", destination: `${API_BASE}/search` },
      { source: "/recommendations", destination: `${API_BASE}/recommendations` },
      { source: "/interests/:path*", destination: `${API_BASE}/interests/:path*` },
      { source: "/shortlists/:path*", destination: `${API_BASE}/shortlists/:path*` },
      { source: "/subscriptions/:path*", destination: `${API_BASE}/subscriptions/:path*` },
      { source: "/photos/:path*", destination: `${API_BASE}/photos/:path*` },
      { source: "/admin/:path*", destination: `${API_BASE}/admin/:path*` },
      { source: "/calls/:path*", destination: `${API_BASE}/calls/:path*` },
      { source: "/verification/:path*", destination: `${API_BASE}/verification/:path*` },
      { source: "/reports", destination: `${API_BASE}/reports` },
      { source: "/ready", destination: `${API_BASE}/ready` },
      { source: "/health", destination: `${API_BASE}/health` },
    ];
  },
};

module.exports = nextConfig;
