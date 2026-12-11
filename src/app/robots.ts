import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/", "/about"] },
    sitemap: "https://meowly.qzz.io/sitemap.xml",
  };
}
