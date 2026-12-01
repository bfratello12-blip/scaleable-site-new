import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/content/caseStudies";
import { cn } from "@/lib/cn";
import { ANALYTICS_EVENTS, tracked } from "@/lib/analytics";

export function CaseStudyCard({
  study,
  tone = "dark",
  featured = false,
  showImage = false,
  className,
}: {
  study: CaseStudy;
  tone?: "light" | "dark";
  featured?: boolean;
  /** Shows the dashboard screenshot: above the copy, or beside it on featured cards from `lg`. */
  showImage?: boolean;
  className?: string;
}) {
  const isDark = tone === "dark";
  const { rows } = study.results;
  const highlights = [...rows.filter((row) => row.primary), ...rows.filter((row) => !row.primary)];

  return (
    <Link
      href={`/results/${study.slug}`}
      {...tracked(ANALYTICS_EVENTS.caseStudyOpen, `case_card_${study.slug}`)}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border p-7 transition-[transform,border-color,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:p-9",
        isDark
          ? "border-white/12 bg-white/[0.035] hover:border-brand-400/40 hover:bg-white/[0.06]"
          : "border-ink-900/10 bg-white shadow-lift hover:border-brand-600/35 hover:shadow-lift-lg",
        featured && "lg:p-12",
        featured &&
          showImage &&
          "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand-600/20 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
      />

      {showImage ? (
        <div
          className={cn(
            "relative isolate mb-8 aspect-[2/1] overflow-hidden rounded-2xl border",
            isDark ? "border-white/10 bg-white/5" : "border-ink-900/10 bg-mist-100",
            featured && "lg:order-last lg:mb-0",
          )}
        >
          <Image
            src={study.image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        </div>
      ) : null}

      <div className="relative flex flex-1 flex-col justify-between">
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={cn(
                "rounded-full px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.12em]",
                isDark ? "bg-brand-400/12 text-brand-300" : "bg-brand-700/8 text-brand-700",
              )}
            >
              {study.vertical}
            </span>
            <span className={cn("text-[0.75rem]", isDark ? "text-white/40" : "text-ink-900/45")}>
              {study.adSpend} ad spend
            </span>
          </div>

          <h3
            className={cn(
              featured ? "text-[clamp(1.5rem,1rem+1.6vw,2.25rem)]" : "text-[1.35rem] sm:text-[1.5rem]",
              "leading-[1.14]",
              isDark ? "text-white" : "text-ink-900",
            )}
          >
            {study.headline}
          </h3>

          <p
            className={cn(
              "max-w-xl text-[0.94rem] leading-relaxed",
              isDark ? "text-white/60" : "text-ink-900/62",
            )}
          >
            {study.summary}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-6">
          <div
            className={cn(
              "grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-6 sm:grid-cols-4",
              isDark ? "border-white/10" : "border-ink-900/10",
            )}
          >
            {highlights.slice(0, 4).map((row) => (
              <div key={row.label} className="flex flex-col gap-1">
                <span
                  className={cn(
                    "font-display text-[1.35rem] font-semibold tracking-[-0.03em]",
                    row.change.startsWith("+")
                      ? "text-gradient-brand"
                      : isDark
                        ? "text-white/55"
                        : "text-ink-900/50",
                  )}
                >
                  {row.change}
                </span>
                <span
                  className={cn(
                    "text-[0.73rem] leading-tight",
                    isDark ? "text-white/45" : "text-ink-900/50",
                  )}
                >
                  {row.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className={cn("text-[0.75rem]", isDark ? "text-white/40" : "text-ink-900/45")}>
              {study.period}
            </span>
            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-2 text-[0.85rem] font-medium",
                isDark ? "text-brand-300" : "text-brand-700",
              )}
            >
              Read the breakdown
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
