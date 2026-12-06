import { publishedContent as publishedAudiences } from "@/lib/audiences/server";
import { audienceRoutes } from "@/lib/audiences/routes";
import type { MetadataRoute } from "next";
import {hasPublishedTeam} from "@/lib/team/server";
import { publishedStudio } from "@/lib/studio/server";
import posts from "@/content/posts/index.json";
import { jobs } from "@/lib/careers/server";
export const dynamic = "force-dynamic";

const siteDomain = process.env.NEXT_PUBLIC_SITE_URL || "https://2nspira.com";

const pages: Array<{
  path: string;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
}> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/ai-team", priority: 0.7, changeFrequency: "monthly" },
  { path: "/personal-ai-assistant", priority: 0.6, changeFrequency: "monthly" },
  { path: "/ai-enablement", priority: 0.8, changeFrequency: "monthly" },
  { path: "/automation-systems-optimization", priority: 0.8, changeFrequency: "monthly" },
  { path: "/managed-services-support", priority: 0.8, changeFrequency: "monthly" },
  { path: "/accounts-receivable-workflow-automation", priority: 0.7, changeFrequency: "monthly" },
  { path: "/custom-software-development", priority: 0.8, changeFrequency: "monthly" },
  { path: "/websites", priority: 0.8, changeFrequency: "monthly" },
  { path: "/who-we-serve", priority: 0.8, changeFrequency: "monthly" },
  { path: "/work", priority: 0.8, changeFrequency: "monthly" },
  { path: "/demos", priority: 0.8, changeFrequency: "monthly" },
  { path: "/demos/ai-invoice-workflow", priority: 0.7, changeFrequency: "monthly" },
  { path: "/demos/ai-operations", priority: 0.7, changeFrequency: "monthly" },
  { path: "/demos/education", priority: 0.7, changeFrequency: "monthly" },
  { path: "/demos/property-management", priority: 0.7, changeFrequency: "monthly" },
  { path: "/demos/manufacturing", priority: 0.7, changeFrequency: "monthly" },
  { path: "/technology-advisory", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "monthly" },
  { path: "/terms-conditions", priority: 0.3, changeFrequency: "monthly" },
  { path: "/refund-cancellation", priority: 0.3, changeFrequency: "monthly" },
  { path: "/copyright", priority: 0.3, changeFrequency: "monthly" },
  { path: "/shop", priority: 0.7, changeFrequency: "monthly" },
  { path: "/shop/printables-games", priority: 0.7, changeFrequency: "monthly" },
  { path: "/shop/coloring-books", priority: 0.7, changeFrequency: "monthly" },
  { path: "/shop/art-prints", priority: 0.7, changeFrequency: "monthly" },
  { path: "/books", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/categories/trust-is-the-operating-system", priority: 0.6, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.6, changeFrequency: "monthly" },
  { path: "/insights", priority: 0.7, changeFrequency: "weekly" },
  { path: "/videos", priority: 0.7, changeFrequency: "weekly" },
  { path: "/studio", priority: 0.8, changeFrequency: "weekly" },
  { path: "/studio/watch", priority: 0.7, changeFrequency: "weekly" },
  { path: "/studio/listen/pull-my-own-strings", priority: 0.6, changeFrequency: "monthly" },
  { path: "/studio/listen", priority: 0.7, changeFrequency: "weekly" },
  { path: "/resources", priority: 0.9, changeFrequency: "monthly" },
  { path: "/resources/strength-profile", priority: 0.8, changeFrequency: "monthly" },
  { path: "/resources/ai-readiness-scorecard", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const openings = await jobs(true).catch(() => []);
  const studio = await publishedStudio();
  // Fail closed for navigation/discovery without taking unrelated pages offline.
  const audiences = await publishedAudiences().catch(() => ({ industries: [] }));
  return [...audiences.industries.filter(i=>i.page && audienceRoutes[i.id]).map(i=>({url:`${siteDomain}${audienceRoutes[i.id]}`,changeFrequency:"monthly" as const,priority:0.8})), ...studio.groups.filter(g=>["read","play"].includes(g.id)).map(g=>({url:`${siteDomain}/studio/${g.id}`,changeFrequency:"weekly" as const,priority:0.7})), ...studio.items.filter(i=>!i.url).map(i=>({url:`${siteDomain}/creative-studio/${i.id}`, changeFrequency:"weekly" as const, priority:0.6})), ...(await hasPublishedTeam() ? [{url: `${siteDomain}/team-delivery`,changeFrequency: "monthly" as const,priority: 0.8}] : []), ...openings.map(job => ({ url: `${siteDomain}/careers/${job.id}`, ...(job.updatedAt ? { lastModified: job.updatedAt } : {}), changeFrequency: "weekly" as const, priority: 0.6 })), ...pages.map(({ path, priority, changeFrequency }) => ({
    url: `${siteDomain}${path}`,
    changeFrequency,
    priority,
  })), ...posts.map(post => ({url: `${siteDomain}/post/${post.slug}`, lastModified: post.dateModified, changeFrequency: "monthly" as const, priority: 0.6}))];
}
