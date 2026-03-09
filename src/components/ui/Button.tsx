import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost";

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-domum-cyan/30";
  const styles =
    variant === "primary"
      ? "bg-domum-cyan/15 text-domum-fg ring-1 ring-domum-cyan/30 hover:bg-domum-cyan/20"
      : "border border-white/12 bg-white/5 text-domum-fg hover:bg-white/8";

  return (
    <a href={href} className={cn(base, styles, className)}>
      {children}
    </a>
  );
}
