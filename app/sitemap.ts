import { MetadataRoute } from "next";
import { services } from "@/lib/data/services";
import { blogPosts } from "@/lib/data/blog-posts";
import { SITE_URL, absoluteUrl } from "@/lib/site";

const baseUrl = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages = [
    { url: baseUrl, changeFrequency: "weekly" as const, priority: 1.0, lastModified: now },
    { url: `${baseUrl}/gioi-thieu`, changeFrequency: "monthly" as const, priority: 0.8, lastModified: now },
    { url: `${baseUrl}/dich-vu`, changeFrequency: "weekly" as const, priority: 0.9, lastModified: now },
    { url: `${baseUrl}/bang-gia`, changeFrequency: "weekly" as const, priority: 0.9, lastModified: now },
    { url: `${baseUrl}/kien-thuc-nha-khoa`, changeFrequency: "weekly" as const, priority: 0.8, lastModified: now },
    { url: `${baseUrl}/khach-hang-noi-gi`, changeFrequency: "monthly" as const, priority: 0.7, lastModified: now },
    { url: `${baseUrl}/hinh-anh`, changeFrequency: "monthly" as const, priority: 0.6, lastModified: now },
    { url: `${baseUrl}/lien-he`, changeFrequency: "monthly" as const, priority: 0.8, lastModified: now },
  ];

  const servicePages = services.map((s) => ({
    url: absoluteUrl(`/dich-vu/${s.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.85,
    lastModified: now,
  }));

  const blogPages = blogPosts.map((p) => ({
    url: absoluteUrl(`/${p.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.75,
    lastModified: new Date(p.date),
  }));

  return [...staticPages, ...servicePages, ...blogPages];
}
