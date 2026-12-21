import { ImageIcon, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function PhotoPlaceholder({
  label,
  aspect = "aspect-[4/3]",
  icon: Icon = ImageIcon,
  className,
}: {
  label: string;
  aspect?: string;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 border border-dashed border-[#212120]/25 bg-[#efe2cc] p-4 text-center",
        aspect,
        className,
      )}
    >
      <Icon className="size-6 text-muted-foreground" />
      <span className="text-xs text-muted-foreground">Photo: {label}</span>
    </div>
  );
}
