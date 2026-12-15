import Image from "next/image";
import { cn } from "@/lib/cn";

export function LogoMark({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Image
      src="/images/sasinan-tree.png"
      alt=""
      width={128}
      height={128}
      aria-hidden="true"
      className={cn("h-10 w-10 object-contain drop-shadow-sm", className)}
      data-tone={tone}
    />
  );
}

export function LogoWordmark({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className={cn("flex items-center gap-2 sm:gap-2.5", className)}>
      <LogoMark
        tone={tone}
        className="h-8 w-8 sm:h-10 sm:w-10"
      />
      <div className="leading-none">
        <div
          className={cn(
            "font-display text-lg sm:text-2xl font-semibold tracking-[0.14em] sm:tracking-[0.18em]",
            tone === "light" ? "text-ivory" : "text-mahogany-dark",
          )}
        >
          SASINAN
        </div>
        <div
          className={cn(
            "mt-1 whitespace-nowrap text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.18em]",
            tone === "light" ? "text-gold-soft" : "text-gold-dark",
          )}
        >
          Thai Massage &amp; Spa
          <span className="hidden sm:inline"> · Sherwood</span>
        </div>
      </div>
    </div>
  );
}
