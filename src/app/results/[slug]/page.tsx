import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/marketing/ArticleBody";
import { CtaBand } from "@/components/marketing/CtaBand";
import { PageHero } from "@/components/marketing/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading, Shell } from "@/components/ui/Section";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { ANALYTICS_EVENTS, tracked } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";
import { BOOK_CALL_URL } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return pageMetadata({ title: "Case study", description: "Case study", path: `/results/${slug}` });

  return pageMetadata({
    title: study.headline,
    description: study.summary,
    path: `/results/${study.slug}`,
    keywords: ["Shopify case study", "ecommerce profit growth", study.vertical],
  });
}

function ChangePill({ change, className }: { change: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-semibold",
        change.startsWith("+") ? "bg-profit-500/12 text-[#0B7A55]" : "bg-ink-900/6 text-ink-900/55",
        className,
      )}
    >
      {change}
    </span>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((s) => s.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  const details = [
    { label: "Reporting period", value: study.period },
    { label: "Ad spend", value: study.adSpend },
    { label: "Platform", value: study.platform },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Client Success Stories", path: "/results" },
          { name: study.vertical, path: `/results/${study.slug}` },
        ])}
      />

      <PageHero
        eyebrow={`${study.vertical} · ${study.platform}`}
        title={study.headline}
        lede={study.summary}
        actions={
          <>
            <Button
              href={BOOK_CALL_URL}
              size="lg"
              trailingIcon
              {...tracked(ANALYTICS_EVENTS.bookCall, `case_${study.slug}_hero`)}
            >
              Book a call
            </Button>
            <Button href="/results" variant="light" size="lg">
              All case studies
            </Button>
          </>
        }
        meta={details}
        aside={
          <div className="flex flex-col gap-5 rounded-3xl border border-white/12 bg-white/[0.04] p-8">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-300">
              Headline outcome
            </p>
            <p className="font-display text-[clamp(3rem,2rem+4vw,4.75rem)] font-semibold leading-none tracking-[-0.05em] text-gradient-brand">
              {study.heroMetric.value}
            </p>
            <div>
              <p className="text-[1.05rem] font-medium text-white">{study.heroMetric.label}</p>
              <p className="mt-1 text-[0.9rem] leading-relaxed text-white/55">
                {study.heroMetric.caption}
              </p>
            </div>
          </div>
        }
      />

      {/* ------------------------------------------------------- DASHBOARD */}
      <Section tone="mist" size="md">
        <Shell>
          <Reveal>
            <SectionHeading
              eyebrow="Measured in ScaleAble"
              title="The dashboard behind the numbers."
              lede={`The store's ScaleAble dashboard for ${study.period}, with each figure compared against the previous period.`}
            />
          </Reveal>

          <Reveal delay={90}>
            <figure className="mt-12 overflow-hidden rounded-3xl border border-ink-900/10 bg-white p-2 shadow-lift-lg sm:p-2.5">
              <div aria-hidden="true" className="flex items-center gap-2 px-3 pb-2.5 pt-1.5">
                <span className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-danger-400/70" />
                  <span className="h-2 w-2 rounded-full bg-signal-400/70" />
                  <span className="h-2 w-2 rounded-full bg-profit-400/70" />
                </span>
                <span className="ml-2 min-w-0 truncate rounded-md bg-ink-900/5 px-2 py-0.5 font-mono text-[0.62rem] tracking-tight text-ink-900/50">
                  app.scaleableapp.com / dashboard
                </span>
              </div>
              <Image
                src={study.image.src}
                alt={study.image.alt}
                width={study.image.width}
                height={study.image.height}
                sizes="(min-width: 1312px) 1232px, 100vw"
                className="h-auto w-full rounded-2xl border border-ink-900/8"
              />
            </figure>
          </Reveal>
        </Shell>
      </Section>

      {/* ----------------------------------------------------------- STORY */}
      <Section tone="white" size="md">
        <Shell>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <SectionHeading eyebrow="The breakdown" title="How profit grew." className="mb-0" />
                <div className="mt-8 flex flex-col gap-3 text-[0.88rem] text-ink-900/55">
                  {[{ label: "Vertical", value: study.vertical }, ...details].map((item) => (
                    <p key={item.label}>
                      <span className="font-medium text-ink-900">{item.label}</span> · {item.value}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal>
              <article className="max-w-[44rem]">
                <ArticleBody blocks={[...study.body, { type: "h2", text: study.results.heading }]} />

                <div className="mt-8 overflow-hidden rounded-2xl border border-ink-900/10">
                  {/* Desktop table */}
                  <table className="hidden w-full border-collapse text-left sm:table">
                    <caption className="sr-only">
                      {study.results.heading}: {study.period}, compared with the previous period
                    </caption>
                    <thead>
                      <tr className="bg-mist-100">
                        {["Metric", study.period, "Change vs. previous period"].map((head) => (
                          <th
                            key={head}
                            scope="col"
                            className="px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-900/50"
                          >
                            {head}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ink-900/8">
                      {study.results.rows.map((row) => (
                        <tr key={row.label} className={row.primary ? "bg-profit-500/5" : "bg-white"}>
                          <th
                            scope="row"
                            className={cn(
                              "px-6 py-5 text-left text-[0.98rem] text-ink-900",
                              row.primary ? "font-semibold" : "font-medium",
                            )}
                          >
                            {row.label}
                          </th>
                          <td
                            className={cn(
                              "px-6 py-5 font-mono text-[0.95rem] text-ink-900",
                              row.primary && "font-semibold",
                            )}
                          >
                            {row.value}
                          </td>
                          <td className="px-6 py-5">
                            <ChangePill change={row.change} className="px-3 py-1 text-[0.85rem]" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Mobile cards */}
                  <div className="sm:hidden">
                    <p className="bg-mist-100 px-5 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-ink-900/50">
                      {study.period} · vs. previous period
                    </p>
                    <div className="divide-y divide-ink-900/8">
                      {study.results.rows.map((row) => (
                        <div
                          key={row.label}
                          className={cn(
                            "flex items-center justify-between gap-4 p-5",
                            row.primary ? "bg-profit-500/5" : "bg-white",
                          )}
                        >
                          <div>
                            <p
                              className={cn(
                                "text-[0.98rem] text-ink-900",
                                row.primary ? "font-semibold" : "font-medium",
                              )}
                            >
                              {row.label}
                            </p>
                            <p
                              className={cn(
                                "mt-1 font-mono text-[0.9rem]",
                                row.primary ? "font-semibold text-ink-900" : "text-ink-900/70",
                              )}
                            >
                              {row.value}
                            </p>
                          </div>
                          <ChangePill change={row.change} className="shrink-0 px-2.5 py-1 text-[0.8rem]" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {study.conclusion ? <ArticleBody blocks={study.conclusion} /> : null}
              </article>
            </Reveal>
          </div>
        </Shell>
      </Section>

      {/* ------------------------------------------------------------- NEXT */}
      <Section tone="mist" size="sm">
        <Shell>
          <Reveal>
            <Link
              href={`/results/${next.slug}`}
              {...tracked(ANALYTICS_EVENTS.caseStudyOpen, `case_next_${next.slug}`)}
              className="group flex flex-col justify-between gap-6 rounded-3xl border border-ink-900/10 bg-white p-8 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-brand-600/35 sm:flex-row sm:items-center sm:p-10"
            >
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
                  Next case study
                </p>
                <h2 className="mt-3 max-w-xl text-[1.35rem] leading-snug text-ink-900">
                  {next.headline}
                </h2>
                <p className="mt-2 text-[0.88rem] text-ink-900/50">
                  {next.vertical} · {next.period}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 whitespace-nowrap text-[0.9rem] font-medium text-brand-700">
                Read it
                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </span>
            </Link>
          </Reveal>
        </Shell>
      </Section>

      <CtaBand location={`case_${study.slug}_footer_cta`} />
    </>
  );
}
