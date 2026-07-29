import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { COMPETITORS } from "@/lib/competitors";
import { USE_CASES } from "@/lib/use-cases";
import { getAllPosts } from "@/lib/blog";
import { recentPublic } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "", "/features", "/pricing", "/about", "/contact", "/use-cases", "/compare",
    "/blog", "/studio", "/best-social-media-management-tool", "/best-buffer-alternative",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const vs = COMPETITORS.map((c) => ({
    url: `${base}/vs/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7,
  }));
  const uc = USE_CASES.map((u) => ({
    url: `${base}/for/${u.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6,
  }));
  const posts = getAllPosts().map((p) => ({
    url: `${base}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.6,
  }));

  let results: MetadataRoute.Sitemap = [];
  try {
    const pub = await recentPublic(50);
    results = pub.map((r) => ({
      url: `${base}/r/${r.analysis.shareSlug}`, lastModified: new Date(r.createdAt), changeFrequency: "monthly" as const, priority: 0.5,
    }));
  } catch {}

  return [...staticRoutes, ...vs, ...uc, ...posts, ...results];
}
