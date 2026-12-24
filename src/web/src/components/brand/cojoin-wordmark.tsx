import { cn } from "@/lib/utils"

export function CojoinWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-sans font-medium tracking-tight", className)}>
      <span className="text-brand-cojoin-navy">cojoin</span>
      <span className="text-brand-cojoin-emerald">.app</span>
    </span>
  )
}
