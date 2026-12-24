import Image from "next/image";
import { CojoinWordmark } from "@/components/brand/cojoin-wordmark";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { icon: 28, text: "text-2xl" },
  lg: { icon: 36, text: "text-4xl" },
} as const;

export function Logo({
  size = "sm",
  className,
  iconOnly = false,
}: {
  size?: "sm" | "lg";
  className?: string;
  iconOnly?: boolean;
}) {
  const { icon, text } = sizes[size];

  return (
    <span className={cn("flex items-center gap-2 select-none", className)}>
      <Image
        src="/cojoin.svg"
        alt="cojoin.app"
        width={icon}
        height={icon}
      />
      {!iconOnly && <CojoinWordmark className={text} />}
    </span>
  );
}
