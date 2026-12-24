import { tid } from "@/lib/community/testids"
import { cn } from "@/lib/utils"

const RING = "M 194 39 C 277 26 321 88 341 174 C 365 276 330 317 222 349 C 116 381 67 337 39 236 C 7 127 40 72 194 39 Z M 201 86 C 88 110 62 137 87 224 C 110 307 137 325 216 301 C 299 276 318 255 294 178 C 276 111 253 76 201 86 Z"

export function AnimatedAlookLogo({ className }: { className?: string; characterOnly?: boolean }) {
  return (
    <svg
      viewBox="10 -60 520 520"
      role="img"
      aria-label="cojoin.app"
      data-testid={tid.alookLogo}
      className={cn("pointer-events-none select-none", className)}
    >
      <path d={RING} fillRule="evenodd" fill="var(--brand-cojoin-emerald)" />
      <path d={RING} fillRule="evenodd" fill="var(--brand-cojoin-navy)" transform="translate(160 0)" />
    </svg>
  )
}
