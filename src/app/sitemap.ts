import type { MetadataRoute } from "next";
import { AMAZON_PRODUCTS } from "@/data/amazonProducts";
import { CLUSTER_TYPES } from "@/lib/clusterArticles";
import { UA_KB_ARTICLES } from "@/data/uaKnowledgeBase";
import { UA_SEO_GUIDES } from "@/data/uaSeoGuides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aisoftwarestudio.co";
  const now = new Date();

  // Core high-value pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    // UA Growth Academy (EN + VI with hreflang alternates)
    {
      url: `${baseUrl}/ua-marketing-course`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${baseUrl}/ua-marketing-course`,
          vi: `${baseUrl}/ua-marketing-course/vi`,
        },
      },
    },
    {
      url: `${baseUrl}/ua-marketing-course/vi`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${baseUrl}/ua-marketing-course`,
          vi: `${baseUrl}/ua-marketing-course/vi`,
        },
      },
    },
    // UA Deep-Dive SEO Guides Hub (EN + VI)
    {
      url: `${baseUrl}/ua-marketing-course/guides`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${baseUrl}/ua-marketing-course/guides`,
          vi: `${baseUrl}/ua-marketing-course/vi/guides`,
        },
      },
    },
    {
      url: `${baseUrl}/ua-marketing-course/vi/guides`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${baseUrl}/ua-marketing-course/guides`,
          vi: `${baseUrl}/ua-marketing-course/vi/guides`,
        },
      },
    },
    // UA Knowledge Base Hub (EN + VI)
    {
      url: `${baseUrl}/ua-marketing-course/kb`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/ua-marketing-course/kb`,
          vi: `${baseUrl}/ua-marketing-course/vi/kb`,
        },
      },
    },
    {
      url: `${baseUrl}/ua-marketing-course/vi/kb`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/ua-marketing-course/kb`,
          vi: `${baseUrl}/ua-marketing-course/vi/kb`,
        },
      },
    },
    // UA Donate (EN + VI)
    {
      url: `${baseUrl}/ua-marketing-course/donate`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
      alternates: {
        languages: {
          en: `${baseUrl}/ua-marketing-course/donate`,
          vi: `${baseUrl}/ua-marketing-course/vi/donate`,
        },
      },
    },
    {
      url: `${baseUrl}/ua-marketing-course/vi/donate`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
      alternates: {
        languages: {
          en: `${baseUrl}/ua-marketing-course/donate`,
          vi: `${baseUrl}/ua-marketing-course/vi/donate`,
        },
      },
    },
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/affiliate-disclosure`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  // All 10 Deep-Dive UA SEO Pillar Guides in both EN & VI (20 static URLs)
  const uaGuidePages: MetadataRoute.Sitemap = UA_SEO_GUIDES.flatMap((guide) => {
    const enUrl = `${baseUrl}/ua-marketing-course/guides/${guide.slug}`;
    const viUrl = `${baseUrl}/ua-marketing-course/vi/guides/${guide.slug}`;
    const alternates = { languages: { en: enUrl, vi: viUrl } };
    return [
      { url: enUrl, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9, alternates },
      { url: viUrl, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9, alternates },
    ];
  });

  // All 28 UA Q&A Knowledge Base articles in both EN & VI (56 static URLs)
  const uaKbPages: MetadataRoute.Sitemap = UA_KB_ARTICLES.flatMap((art) => {
    const enUrl = `${baseUrl}/ua-marketing-course/kb/${art.slug}`;
    const viUrl = `${baseUrl}/ua-marketing-course/vi/kb/${art.slug}`;
    const alternates = { languages: { en: enUrl, vi: viUrl } };
    return [
      { url: enUrl, lastModified: now, changeFrequency: "weekly" as const, priority: 0.85, alternates },
      { url: viUrl, lastModified: now, changeFrequency: "weekly" as const, priority: 0.85, alternates },
    ];
  });

  // All 102 individual product pillar review pages
  const productPillarPages: MetadataRoute.Sitemap = AMAZON_PRODUCTS.map((product) => ({
    url: `${baseUrl}/reviews/${product.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // All 510 Topic Cluster sub-articles (5 distinct SEO articles per product)
  const clusterPages: MetadataRoute.Sitemap = [];
  for (const product of AMAZON_PRODUCTS) {
    for (const type of CLUSTER_TYPES) {
      clusterPages.push({
        url: `${baseUrl}/reviews/${product.id}/${type.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return [...staticPages, ...uaGuidePages, ...uaKbPages, ...productPillarPages, ...clusterPages];
}
