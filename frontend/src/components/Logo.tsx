import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={cn("h-8 w-8", className)} aria-hidden="true">
      <rect width="32" height="32" rx="7" className="fill-secondary" />
      <path d="M10 5C10 10 22 10 22 16C22 22 10 22 10 27" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 5C22 10 10 10 10 16C10 22 22 22 22 27" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinecap="round" opacity="0.4" />
      <line x1="11.4" y1="9" x2="20.6" y2="9" stroke="var(--color-primary)" strokeWidth="1.4" />
      <line x1="10" y1="16" x2="22" y2="16" stroke="var(--color-primary)" strokeWidth="1.4" />
      <line x1="11.4" y1="23" x2="20.6" y2="23" stroke="var(--color-primary)" strokeWidth="1.4" />
    </svg>
  );
}

export function Logo({ className, wordmarkClassName }: { className?: string; wordmarkClassName?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className={cn("text-lg font-semibold tracking-tight", wordmarkClassName)}>
        Variant<span className="text-primary">Scope</span>
      </span>
    </span>
  );
}
