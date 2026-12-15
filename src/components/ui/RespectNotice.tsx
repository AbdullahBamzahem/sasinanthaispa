import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/cn";
import { RESPECT_NOTICE } from "@/lib/env";

export function RespectNotice({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-2xl border p-4 sm:p-5 text-sm leading-relaxed",
        tone === "dark"
          ? "border-gold/30 bg-gold/10 text-ivory/90"
          : "border-teak/20 bg-white/60 text-ink",
        className,
      )}
    >
      <ShieldAlert
        size={18}
        className={cn(
          "mt-0.5 shrink-0",
          tone === "dark" ? "text-gold-soft" : "text-gold-dark",
        )}
        aria-hidden="true"
      />
      <div>
        <p className="font-semibold uppercase tracking-[0.14em] text-xs mb-1">
          Respect &amp; professional conduct
        </p>
        <p>{RESPECT_NOTICE}</p>
      </div>
    </div>
  );
}
