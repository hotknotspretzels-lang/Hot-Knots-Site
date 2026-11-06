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
        "flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-foreground/20 bg-muted/40 p-4 text-center",
        aspect,
        className,
      )}
    >
      <Icon className="size-6 text-muted-foreground" />
      <span className="text-xs text-muted-foreground">Photo: {label}</span>
    </div>
  );
}
