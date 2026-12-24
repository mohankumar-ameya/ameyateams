import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { AnimatedAlookLogo } from "./animated-alook-logo"

describe("AnimatedAlookLogo", () => {
  it("renders the static cojoin two-ring mark for every mode", () => {
    for (const characterOnly of [false, true]) {
      const html = renderToStaticMarkup(createElement(AnimatedAlookLogo, { className: "size-10", characterOnly }))

      expect(html).toContain('role="img"')
      expect(html).toContain('aria-label="cojoin.app"')
      expect(html).toContain('data-testid="community-alook-logo"')
      expect(html).toContain('class="pointer-events-none select-none size-10"')
      expect(html.match(/<path/g)).toHaveLength(2)
      expect(html).toContain('fill="var(--brand-cojoin-emerald)"')
      expect(html).toContain('fill="var(--brand-cojoin-navy)" transform="translate(160 0)"')
    }
  })
})
