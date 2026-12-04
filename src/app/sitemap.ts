import type { MetadataRoute } from "next";
import { AMAZON_PRODUCTS } from "@/data/amazonProducts";
import { CLUSTER_TYPES } from "@/lib/clusterArticles";
import { UA_KB_ARTICLES } from "@/data/uaKnowledgeBase";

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
    {
      url: `${baseUrl}/ua-marketing-course`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/ua-marketing-course/kb`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ua-marketing-course/donate`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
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
        priority: 0.80,
      });
    }
  }

  const uaKbPages: MetadataRoute.Sitemap = UA_KB_ARTICLES.map((art) => ({
    url: `${baseUrl}/ua-marketing-course/kb/${art.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticPages, ...uaKbPages, ...productPillarPages, ...clusterPages];
}
