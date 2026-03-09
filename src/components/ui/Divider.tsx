export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="h-px w-full bg-white/8" />
      <div className="pointer-events-none absolute inset-0 mx-auto h-px w-48 bg-gradient-to-r from-transparent via-domum-cyan/40 to-transparent" />
    </div>
  );
}
