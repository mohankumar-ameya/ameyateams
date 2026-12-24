import { existsSync, readFileSync } from "node:fs"
import { createHash } from "node:crypto"
import sharp from "sharp"
import { describe, expect, it } from "vitest"
import { SITE_OG_IMAGE, SITE_OG_IMAGE_URL, siteMetadata } from "@/lib/seo/site-metadata"

const home = new URL("../(home)/", import.meta.url)
const card = new URL(`../../../public${SITE_OG_IMAGE_URL}`, import.meta.url)

describe("homepage social images", () => {
  it("serves the same static 1200 by 630 card for Open Graph and Twitter", async () => {
    const og = readFileSync(card)

    expect(SITE_OG_IMAGE_URL).toContain(createHash("sha256").update(og).digest("hex").slice(0, 12))
    expect(siteMetadata.openGraph).toMatchObject({ images: [SITE_OG_IMAGE] })
    expect(siteMetadata.twitter).toMatchObject({ images: [SITE_OG_IMAGE_URL] })
    expect(await sharp(og).metadata()).toMatchObject({ format: "png", width: 1200, height: 630 })
    expect(og.byteLength).toBeLessThan(5 * 1024 * 1024)
    expect(SITE_OG_IMAGE.alt).toBe("cojoin.app | Multi-Agent Collaboration for Team and Friends")
    expect(existsSync(new URL("opengraph-image.tsx", home))).toBe(false)
    expect(existsSync(new URL("twitter-image.tsx", home))).toBe(false)
  })
})
