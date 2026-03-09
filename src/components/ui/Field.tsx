import { cn } from "@/lib/cn";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className, ...rest } = props;
  return (
    <input
      {...rest}
      className={cn(
        "h-12 w-full rounded-xl2 border border-white/10 bg-black/30 px-4 text-sm text-domum-fg outline-none",
        "placeholder:text-domum-muted/70 focus:border-domum-cyan/40",
        className
      )}
    />
  );
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { className, ...rest } = props;
  return (
    <textarea
      {...rest}
      className={cn(
        "min-h-28 w-full rounded-xl2 border border-white/10 bg-black/30 px-4 py-3 text-sm text-domum-fg outline-none",
        "placeholder:text-domum-muted/70 focus:border-domum-cyan/40",
        className
      )}
    />
  );
}
