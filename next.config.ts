import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== 'production'

// The site loads nothing from third parties (fonts are self-hosted by
// next/font), so the policy can be tight. 'unsafe-inline' for scripts is
// needed by Next's inline bootstrap and the JSON-LD blocks without switching
// every page to per-request nonces (which would disable static rendering).
// vercel.live is the Vercel preview toolbar (comments on preview deploys).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''} https://vercel.live`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self' https://vercel.live${dev ? ' ws:' : ''}`,
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "frame-src https://vercel.live",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(dev ? [] : ['upgrade-insecure-requests']),
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // artwork in /public is not content-hashed, so cache it for a week and
      // revalidate in the background rather than forever
      { source: '/:dir(home|home2|journal|contact)/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
    ]
  },
  // the homepage preview became the homepage on 2026-11-19
  async redirects() {
    return [{ source: '/home-preview', destination: '/', permanent: true }]
  },
};

export default nextConfig;
