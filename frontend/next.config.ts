import fs from 'node:fs';
import path from 'node:path';
import type { NextConfig } from 'next';

/**
 * Cloudflare Web Analytics. The beacon is served from one origin and reports
 * to another, so both are named: `script-src` for the file and `connect-src`
 * for the measurement it posts back.
 */
const BEACON_SCRIPT = 'https://static.cloudflareinsights.com';
const BEACON_REPORT = 'https://cloudflareinsights.com';
const ADSENSE_SCRIPT =
  'https://pagead2.googlesyndication.com https://adtrafficquality.google https://*.adtrafficquality.google';
const ADSENSE_FRAME =
  'https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://adtrafficquality.google https://*.adtrafficquality.google https://www.google.com';
const ADSENSE_CONNECT =
  'https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://adtrafficquality.google https://*.adtrafficquality.google';

/**
 * One value that changes on every build, readable on both sides.
 *
 * A tab left open across a deploy holds server-action ids from a build that
 * no longer exists. Next answers those with a 404 and the click does nothing
 * -- no error, no message, the button simply stops working. The page needs to
 * be able to notice, and to notice it needs to know which build it came from
 * and which build the server is serving.
 *
 * `env` is inlined at build time into both bundles, so the browser has the id
 * of the build it was served by and `/frontend-version` has the id of the
 * frontend build answering now. When they differ, the tab is stale.
 */
function resolveBuildId(): string {
  if (process.env.BUILD_ID) return process.env.BUILD_ID;
  if (process.env.NEXT_PUBLIC_BUILD_ID) return process.env.NEXT_PUBLIC_BUILD_ID;
  const idFile = path.join(import.meta.dirname, '.build_id');
  if (fs.existsSync(idFile)) {
    try {
      const val = fs.readFileSync(idFile, 'utf8').trim();
      if (val) return val;
    } catch {
      /* ignore */
    }
  }
  const newId = String(Date.now());
  try {
    fs.writeFileSync(idFile, newId, 'utf8');
  } catch {
    /* ignore */
  }
  return newId;
}

const BUILD_ID = resolveBuildId();

function publicAdsEnv(): Record<string, string> {
  const pick = (publicName: string, serverName: string) => process.env[publicName] ?? process.env[serverName];
  const entries: Array<[string, string | undefined]> = [
    ['NEXT_PUBLIC_ADS_ENABLED', pick('NEXT_PUBLIC_ADS_ENABLED', 'ADS_ENABLED') ?? 'true'],
    ['NEXT_PUBLIC_ADSENSE_PUBLISHER_ID', pick('NEXT_PUBLIC_ADSENSE_PUBLISHER_ID', 'ADSENSE_PUBLISHER_ID')],
    ['NEXT_PUBLIC_ADSENSE_HOME_SLOT', pick('NEXT_PUBLIC_ADSENSE_HOME_SLOT', 'ADSENSE_HOME_SLOT')],
    ['NEXT_PUBLIC_ADSENSE_IN_ARTICLE_SLOT', pick('NEXT_PUBLIC_ADSENSE_IN_ARTICLE_SLOT', 'ADSENSE_IN_ARTICLE_SLOT')],
    ['NEXT_PUBLIC_ADSENSE_MULTIPLEX_SLOT', pick('NEXT_PUBLIC_ADSENSE_MULTIPLEX_SLOT', 'ADSENSE_MULTIPLEX_SLOT')],
  ];
  return Object.fromEntries(entries.filter((entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1] !== ''));
}

const config: NextConfig = {
  generateBuildId: () => BUILD_ID,
  env: {
    NEXT_PUBLIC_BUILD_ID: BUILD_ID,
    // Advertising switches are read by client components too. A server-only
    // ADS_ENABLED never reaches the browser bundle, so the server rendered no
    // ad while the client fell back to "enabled" and rendered one: React
    // hydration error #418 on every page with an ad slot. Inline one build-time
    // value so both sides make the same decision.
    ...publicAdsEnv(),
  },
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // The API is internal. Nothing here should ever construct a browser-facing
  // URL to it, so its address is read only in server code.
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,
  httpAgentOptions: {
    keepAlive: true,
  },
  // Absolute, because Next resolves this against the process's working
  // directory and warns when handed a relative path. It points at the
  // workspace root so tracing follows the contract package's real files
  // through the pnpm store rather than stopping at a symlink.
  outputFileTracingRoot: path.join(import.meta.dirname, '..'),
  // Standalone puts the server and only the files it traced into .next, which
  // is what the container copies.
  output: 'standalone',
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(import.meta.dirname, 'src'),
    };
    return config;
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400,
  },
  experimental: {
    // Avoid 15 parallel static-generation workers exhausting the mini-PC memory.
    // CI may override after measuring available RAM; keep a safe default for on-host builds.
    cpus: Math.max(1, Math.min(4, Number(process.env.MONEYVERSE_NEXT_BUILD_CPUS || 2) || 2)),
    // The contract package ships CommonJS from a workspace path.
    externalDir: true,
    optimizePackageImports: [
      'lucide-react',
      'sonner',
      '@radix-ui/react-dialog',
      '@radix-ui/react-label',
      '@radix-ui/react-separator',
      '@radix-ui/react-slot',
      '@radix-ui/react-tabs',
      '@radix-ui/react-icons',
      'class-variance-authority',
      'clsx',
      'tailwind-merge',
    ],
  },

  /**
   * Browser security headers, and the indexing gate.
   *
   * Set here rather than at the edge so they are versioned with the code that
   * depends on them: a page that starts loading a font from somewhere new
   * and a CSP that forbids it should fail in the same commit, not in two.
   *
   * On `script-src 'unsafe-inline'`. The spec asks for a nonce-based policy.
   * A nonce has to be minted per request and written into the HTML, which in
   * Next means the page can no longer be prerendered — and the prerendered
   * HTML is the reason this application is on Next at all. The compensating
   * position: React escapes every interpolation, the only
   * `dangerouslySetInnerHTML` on the site is JSON-LD this code builds itself,
   * and the directives that actually bound the damage of an injection —
   * `base-uri`, `object-src`, `form-action`, `frame-ancestors`, `connect-src`
   * — are all strict. Revisit if a page ever renders HTML it did not author.
   *
   * On the two Cloudflare origins. Every deployed environment sits behind
   * Cloudflare, and Cloudflare injects its Web Analytics beacon into the
   * response on the way out. A policy that then refuses the script does not
   * prevent anything — the proxy terminates TLS for this site and can already
   * rewrite the document it is serving — it only writes a violation to the
   * console on every page load. Naming the origins is therefore an admission
   * of what already runs, not a new grant. Turning Web Analytics off in the
   * Cloudflare dashboard makes both names removable again.
   *
   * `img-src` admits any HTTPS origin because a gallery photo's URL is
   * whatever host an operator was allowed to register, and that allowlist
   * lives in PostgreSQL where this build cannot read it. An image is not a
   * script; the exposure is a hotlink, not an execution.
   *
   * On the indexing gate: robots.txt alone is not enough. Cloudflare prepends
   * its own managed block, which opens with `User-agent: * / Allow: /`, and a
   * crawler merging that group with ours sees an Allow and a Disallow for the
   * same path — the permissive one can win. `X-Robots-Tag` is not a hint that
   * has to be reconciled with anything.
   */
  async headers() {
    // Tests and the standalone runtime load this config more than once with
    // different deployment settings, so read the switch here rather than at
    // module evaluation time. Reviewed public-page advertising defaults on;
    // an explicit false removes all AdSense CSP origins for test/emergency use.
    const adsEnabled = (process.env.NEXT_PUBLIC_ADS_ENABLED || process.env.ADS_ENABLED || 'true') === 'true';
    const base =
      process.env.APP_BASE_URL ||
      (process.env.NODE_ENV === 'production' ? 'https://easy-scraping.com' : 'http://127.0.0.1:3000');
    // The lobby's socket shares this origin. `connect-src 'self'` has never
    // reliably covered ws:/wss: across browsers, so the socket origin is
    // named outright.
    const socket = base.replace(/^http/, 'ws').replace(/\/$/, '');

    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      adsEnabled ? `frame-src ${ADSENSE_FRAME}` : "frame-src 'none'",
      "form-action 'self'",
      `script-src 'self' 'unsafe-inline' ${BEACON_SCRIPT}${adsEnabled ? ` ${ADSENSE_SCRIPT}` : ''}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self'",
      `connect-src 'self' ${socket} ${BEACON_REPORT}${adsEnabled ? ` ${ADSENSE_CONNECT}` : ''}`,
      "manifest-src 'self'",
      'upgrade-insecure-requests',
    ].join('; ');

    const security = [
      { key: 'content-security-policy', value: csp },
      // Browsers ignore HSTS over plain HTTP, so this is inert locally and
      // makes a downgrade fail closed for a year in front of the tunnel.
      { key: 'strict-transport-security', value: 'max-age=63072000; includeSubDomains; preload' },
      { key: 'referrer-policy', value: 'strict-origin-when-cross-origin' },
      { key: 'permissions-policy', value: 'camera=(), geolocation=(), microphone=(), payment=(), usb=()' },
      { key: 'x-content-type-options', value: 'nosniff' },
      // Redundant beside frame-ancestors, and kept for browsers that honour
      // only the older header.
      { key: 'x-frame-options', value: 'DENY' },
      { key: 'cross-origin-opener-policy', value: 'same-origin' },
      { key: 'cross-origin-resource-policy', value: 'same-origin' },
      { key: 'x-dns-prefetch-control', value: 'on' },
    ];

    const indexingAllowed = process.env.SEO_INDEXING_ENABLED !== 'false';
    if (!indexingAllowed) {
      security.push({ key: 'x-robots-tag', value: 'noindex, nofollow' });
    } else {
      security.push({
        key: 'x-robots-tag',
        value: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      });
    }

    return [
      { source: '/:path*', headers: security },
      // Private administrative and authenticated routes must never inherit public indexing headers
      {
        source: '/admin',
        headers: [
          { key: 'x-robots-tag', value: 'noindex, nofollow, no-store' },
          { key: 'cache-control', value: 'private, no-store, max-age=0, must-revalidate' },
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          { key: 'x-robots-tag', value: 'noindex, nofollow, no-store' },
          { key: 'cache-control', value: 'private, no-store, max-age=0, must-revalidate' },
        ],
      },
      {
        source: '/api/:path*',
        headers: [
          { key: 'x-robots-tag', value: 'noindex, nofollow, no-store' },
          { key: 'cache-control', value: 'no-store, max-age=0' },
        ],
      },
      {
        source: '/account',
        headers: [
          { key: 'x-robots-tag', value: 'noindex, nofollow, no-store' },
          { key: 'cache-control', value: 'private, no-store' },
        ],
      },
      {
        source: '/account/:path*',
        headers: [
          { key: 'x-robots-tag', value: 'noindex, nofollow, no-store' },
          { key: 'cache-control', value: 'private, no-store' },
        ],
      },
      {
        source: '/wallet/:path*',
        headers: [
          { key: 'x-robots-tag', value: 'noindex, nofollow, no-store' },
          { key: 'cache-control', value: 'private, no-store' },
        ],
      },
      {
        source: '/profile/:path*',
        headers: [
          { key: 'x-robots-tag', value: 'noindex, nofollow, no-store' },
          { key: 'cache-control', value: 'private, no-store' },
        ],
      },
      {
        source: '/auth/:path*',
        headers: [
          { key: 'x-robots-tag', value: 'noindex, nofollow, no-store' },
          { key: 'cache-control', value: 'private, no-store' },
        ],
      },
      // The derivatives page is authenticated and must not inherit the public indexing header.
      { source: '/stocks/derivatives', headers: [
        { key: 'x-robots-tag', value: 'noindex, nofollow' },
        { key: 'cache-control', value: 'private, no-store' },
      ] },
    ];
  },

  async redirects() {
    return [
      {
        source: '/notices',
        destination: '/announcements',
        permanent: true,
      },
      {
        source: '/notices/:path*',
        destination: '/announcements/:path*',
        permanent: true,
      },
      {
        source: '/rss',
        destination: '/feed.xml',
        permanent: true,
      },
      {
        source: '/sitemap_index.xml',
        destination: '/sitemap-index.xml',
        permanent: true,
      },
      {
        source: '/sitemap.xml.gz',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/pricing',
        destination: '/features',
        permanent: true,
      },
    ];
  },

  async rewrites() {
    // `fallback`, not the default `afterFiles`: these catch-alls must run only
    // after every Next route, including dynamic BFF handlers such as
    // /api/stocks/[id]/candles, or they shadow them (src/api-rewrite-order.test.ts).
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [
        {
          source: '/api/v1/:path*',
          destination: '/app-api/v1/:path*',
        },
        {
          source: '/api/:path*',
          destination: `${process.env.API_ORIGIN || 'http://127.0.0.1:4550'}/api/:path*`,
        },
      ],
    };
  },
};

export default config;

