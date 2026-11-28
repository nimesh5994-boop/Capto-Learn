import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/*
 * Content-Security-Policy. Everything the app loads comes from its own origin (fonts are self-hosted by next/font, logos
 * are data: URLs, the research stream is same-origin), so the policy is "self" plus the few things Next.js itself needs:
 * inline scripts and styles (hydration data and the theme script) and, in development only, eval and the HMR websocket.
 * A nonce-based policy would be stricter but forces every page to render dynamically; revisit if that becomes acceptable.
 * frame-ancestors 'none' stops other sites embedding the app, which is what prevents click-jacking.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self' blob:${isDev ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Browsers only ever use https for this host once they've seen it (two years); not "preload", which is hard to undo.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Nothing here needs the camera, microphone, location or payments. Full screen (used by the assessments) is left alone.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // PGlite (local dev database) loads its WASM + data files from its own package directory at runtime.
  // @react-pdf/renderer reads its built-in font files from its package at runtime (research reports).
  serverExternalPackages: ["@electric-sql/pglite", "@react-pdf/renderer"],
  // Don't advertise the framework in a response header.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
