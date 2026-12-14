/**
 * next-sitemap configuration.
 * Runs automatically after `next build` (see the "postbuild" script) and
 * generates /public/sitemap.xml and /public/robots.txt.
 *
 * Set NEXT_PUBLIC_SITE_URL in your environment (see .env.example) so the
 * generated URLs use your real domain.
 *
 * @type {import('next-sitemap').IConfig}
 */
module.exports = {
  siteUrl: "https://www.eurocooling.store",
  // Static export: postbuild runs after `next build` writes out/, so the
  // sitemap/robots must land in out/ to be deployed (public/ is already copied).
  outDir: "out",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,
  // Cart / checkout / confirmation are noindex (user-specific) — keep them
  // and the API routes out of the sitemap.
  exclude: ["/cart", "/checkout", "/order-success", "/api/*", "/icon", "/opengraph-image"],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
};
