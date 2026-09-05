/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://sciencepublications.in",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "weekly",
  priority: 0.7,
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
};
