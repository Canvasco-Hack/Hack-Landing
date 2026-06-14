import { cn } from "@/lib/cn";

/** Shared skeleton placeholder primitive. */
export const Sk = ({ className }: { className?: string }) => (
  <div className={cn("animate-pulse rounded bg-white/10", className)} />
);
