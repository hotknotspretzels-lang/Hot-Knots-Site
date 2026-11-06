import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandMark({
  size = "default",
  className,
}: {
  size?: "default" | "lg";
  className?: string;
}) {
  return (
    <span className={cn("font-heading flex items-center text-foreground", className)}>
      <Image
        src="/logo-mark-pretzel.png"
        alt="Hot Knots Pretzels"
        width={size === "lg" ? 56 : 40}
        height={size === "lg" ? 56 : 40}
        className="shrink-0"
      />
    </span>
  );
}
