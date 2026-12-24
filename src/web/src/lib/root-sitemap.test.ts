import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AGENT_RUNTIME_PAGES } from "./agents";
import { COMPARE_PAGES } from "./compare";
import { stepGuides } from "./step-guides";
import { useCases } from "./usecases";
import { buildRootSitemap, serializeRootSitemap } from "./root-sitemap";
import type { BlogDiscoveryManifestV1 } from "./blog-discovery-manifest";

const manifest: BlogDiscoveryManifestV1 = { version: 1, posts: [
  {
    slug: "revised",
    title: "Revised",
    date: "2026-06-08",
    dateModified: "2026-07-23",
    author: "AmeyaTeams Team",
    excerpt: "Revised excerpt.",
  },
  {
    slug: "published",
    title: "Published",
    date: "2026-07-01",
    author: "Gus",
    excerpt: "Published excerpt.",
  },
] };

describe("sitemap", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("lists only indexable public routes", async () => {
    const entries = buildRootSitemap(manifest);
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain("https://cojoin.app");
    expect(urls).toContain("https://cojoin.app/templates");
    expect(urls).toContain("https://cojoin.app/pricing");
    expect(urls).toContain("https://cojoin.app/download");
    expect(urls).toContain("https://cojoin.app/compare");
    expect(urls.filter(url => url.startsWith("https://cojoin.app/compare/"))).toEqual(COMPARE_PAGES.map(page => `https://cojoin.app/compare/${page.slug}`));
    expect(urls).toContain("https://cojoin.app/agents");
    expect(urls.filter(url => url.startsWith("https://cojoin.app/agents/"))).toEqual(AGENT_RUNTIME_PAGES.map(agent => `https://cojoin.app/agents/${agent.slug}`));
    expect(urls).not.toContain("https://cojoin.app/pricing-concept");
    expect(urls).toContain("https://cojoin.app/blog");
    expect(urls).not.toContain("https://cojoin.app/guides");
    expect(urls).toContain("https://cojoin.app/tutorials");
    expect(urls.filter(url => url.startsWith("https://cojoin.app/tutorials/"))).toEqual(stepGuides.map(guide => `https://cojoin.app/tutorials/${guide.slug}`));
    expect(urls).toContain("https://cojoin.app/usecases");
    expect(urls.filter(url => url.startsWith("https://cojoin.app/usecases/"))).toEqual(useCases.map(useCase => `https://cojoin.app/usecases/${useCase.slug}`));
    expect(urls).toContain("https://cojoin.app/privacy");
    expect(urls).toContain("https://cojoin.app/terms");
    expect(urls).toContain("https://cojoin.app/blog/revised");
    expect(urls).not.toContain("https://cojoin.app/sign-in");
    expect(urls).not.toContain("https://cojoin.app/llms.txt");
  });

  it("uses content metadata for stable blog modification dates", async () => {
    vi.setSystemTime("2026-08-19T00:00:00Z");
    const first = buildRootSitemap(manifest);
    vi.setSystemTime("2027-01-01T00:00:00Z");
    const second = buildRootSitemap(manifest);

    expect(second).toEqual(first);
    expect(first.find((entry) => entry.url.endsWith("/blog/revised")))
      .toHaveProperty("lastModified", "2026-07-23");
    expect(first.find((entry) => entry.url.endsWith("/blog/published")))
      .toHaveProperty("lastModified", "2026-07-01");
    expect(first.find((entry) => entry.url === "https://cojoin.app/blog"))
      .toHaveProperty("lastModified", "2026-07-23");
  });

  it("omits unverifiable modification dates from static and template routes", async () => {
    const entries = buildRootSitemap(manifest);
    const datedUrls = new Set([
      "https://cojoin.app/blog",
      "https://cojoin.app/blog/revised",
      "https://cojoin.app/blog/published",
      ...COMPARE_PAGES.map((page) => `https://cojoin.app/compare/${page.slug}`),
    ]);

    for (const entry of entries) {
      if (!datedUrls.has(entry.url)) {
        expect(entry).not.toHaveProperty("lastModified");
      }
    }
  });

  it("serializes stable XML in route order", () => {
    const xml = serializeRootSitemap(buildRootSitemap(manifest));

    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml.indexOf("https://cojoin.app/templates")).toBeLessThan(xml.indexOf("https://cojoin.app/blog"));
    expect(xml).toContain("<lastmod>2026-07-23</lastmod>");
  });

  it("omits Blog URLs for the explicit self-host mode", () => {
    const urls = buildRootSitemap(null).map((entry) => entry.url);

    expect(urls).not.toContain("https://cojoin.app/blog");
    expect(urls).toContain("https://cojoin.app/privacy");
    expect(urls).toContain("https://cojoin.app/terms");
  });

	it("includes an undated Blog index for an empty discovery manifest", () => {
		const blog = buildRootSitemap({ version: 1, posts: [] })
			.find((entry) => entry.url === "https://cojoin.app/blog");

		expect(blog).toEqual({
			url: "https://cojoin.app/blog",
			changeFrequency: "weekly",
			priority: 0.8,
		});
	});

	it("serializes Date values and omits absent optional tags", () => {
		const xml = serializeRootSitemap([{
			url: "https://cojoin.app/a&b",
			lastModified: new Date("2026-08-31T00:00:00.000Z"),
		}]);

		expect(xml).toContain("<loc>https://cojoin.app/a&amp;b</loc>");
		expect(xml).toContain("<lastmod>2026-08-31T00:00:00.000Z</lastmod>");
		expect(xml).not.toContain("<changefreq>");
		expect(xml).not.toContain("<priority>");
	});
});
