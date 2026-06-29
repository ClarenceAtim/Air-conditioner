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
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://cooleuropestore.com",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,
  // The cart page is noindex (user-specific), so keep it out of the sitemap.
  exclude: ["/cart"],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
};
