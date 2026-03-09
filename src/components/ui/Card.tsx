import { cn } from "@/lib/cn";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl2 border border-white/10 bg-white/5 shadow-soft",
        className
      )}
    >
      {children}
    </div>
  );
}
