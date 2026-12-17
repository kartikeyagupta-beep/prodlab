/** @type {import('next').NextConfig} */
const canonical = process.env.NEXT_PUBLIC_CANONICAL_URL ? new URL(process.env.NEXT_PUBLIC_CANONICAL_URL).host : null;

const nextConfig = {
  reactStrictMode: true,
  images: { remotePatterns: [{ protocol: 'https', hostname: 'i.ytimg.com' }, { protocol: 'https', hostname: 'lh3.googleusercontent.com' }] },
  async headers() {
    const escaped = canonical ? canonical.replace(/\./g, '\\.') : null;
    return [
      // Until a canonical address is set, and on every other host after that, nothing is indexed.
      escaped
        ? { source: '/:path*', missing: [{ type: 'host', value: `(www\\.)?${escaped}` }], headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }
        : { source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'" }
        ]
      }
    ];
  }
};
export default nextConfig;
