import type { NextConfig } from 'next';

const trim = (url?: string) => url?.replace(/\/+$/, '');
const media = trim(process.env.WORDPRESS_MEDIA_URL) || trim(process.env.WORDPRESS_URL);

const config: NextConfig = {
  trailingSlash: true,
  outputFileTracingRoot: __dirname,
  turbopack: { root: __dirname },
  // This copy is only a view link: search engines must not index it next to the real site.
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
  async rewrites() {
    return [
      // Yoast sitemaps, with the CMS address replaced by the public one
      { source: '/:file(sitemap_index|[a-z0-9_-]+-sitemap\\d*).xml', destination: '/api/sitemap/:file/' },
      // Uploads keep their public address
      { source: '/wp-content/:path*', destination: `${media}/wp-content/:path*` },
    ];
  },
};

export default config;
