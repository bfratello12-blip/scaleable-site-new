import type { InsightBlock } from "@/content/insights";

/**
 * Client case studies for /results, the home page and the sitemap.
 *
 * Figures come from each store's ScaleAble dashboard for the stated reporting
 * period, compared with the previous period. `image` is a screenshot of that
 * dashboard, served from /public/brand.
 *
 * `body` and `conclusion` render through ArticleBody, so inline `**bold**` is
 * supported. Each study gets its own detail page at /results/[slug].
 */

export type CaseResult = {
  label: string;
  value: string;
  /** Change vs. the previous period, e.g. "+37.3%". */
  change: string;
  /** The headline metric: emphasised in the results table and shown first on cards. */
  primary?: boolean;
};

export type CaseStudy = {
  slug: string;
  vertical: string;
  platform: string;
  /** Reporting window. Also heads the value column of the results table. */
  period: string;
  /** Total ad spend across the reporting period. */
  adSpend: string;
  headline: string;
  /** Opening paragraph — the hero lede, card summary and meta description. */
  summary: string;
  heroMetric: { value: string; label: string; caption: string };
  /** `width` and `height` are the screenshot's intrinsic pixel size. */
  image: { src: string; alt: string; width: number; height: number };
  /** The story between the summary and the results table. */
  body: InsightBlock[];
  results: { heading: string; rows: CaseResult[] };
  /** Closing copy after the results table. */
  conclusion?: InsightBlock[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "furniture-brand-profit-growth",
    vertical: "Furniture",
    platform: "Shopify",
    period: "Jan. 1, 2025 – Nov. 30, 2026",
    adSpend: "$623,434",
    headline: "How a furniture brand grew profit 37.3% after it thought it had hit its ceiling",
    summary:
      "When a furniture retailer came to ScaleAble, the team believed it had taken the business about as far as it could. The question was whether spending more to reach the next customer would leave the business with enough profit to make that growth worthwhile.",
    heroMetric: {
      value: "+37.3%",
      label: "Estimated profit",
      caption: "$1,223,765 in estimated profit, $332,670 more than the previous period.",
    },
    image: {
      src: "/brand/furniture-store.png",
      alt: "ScaleAble dashboard for the furniture retailer showing $1,223,765 in estimated profit, $5,555,101 in revenue, 59,954 orders and $623,434 in ad spend",
      width: 1437,
      height: 693,
    },
    body: [
      {
        type: "p",
        text: "Over the reporting period, the brand grew revenue to **$5.56 million** and generated **$1.22 million in estimated profit**. That was **$332,670 more profit than the previous period**, an increase of **37.3%**.",
      },
      { type: "h2", text: "How we measured growth" },
      {
        type: "p",
        text: "We looked at what the retailer kept from its Shopify sales after accounting for product costs, fulfillment, fees, ad spend, and other business costs. That gave us a way to judge the trade-off as the brand scaled. Reaching more customers could bring down the average return on each advertising dollar and still leave the business earning more overall.",
      },
      {
        type: "p",
        text: "That’s what the numbers showed. Ad spend rose **261.2%** to **$623,434**. As spend increased, the store generated **$8.91 in revenue for every $1 spent on advertising**, a decline of **56.7%** from the previous period. By that measure alone, performance looked weaker. But the store also handled **50.6% more orders**, and the additional sales more than covered the rise in costs.",
      },
    ],
    results: {
      heading: "The results",
      rows: [
        { label: "Shopify revenue", value: "$5,555,101", change: "+56.5%" },
        { label: "Orders", value: "59,954", change: "+50.6%" },
        { label: "Average order value", value: "$92.66", change: "+3.9%" },
        { label: "Estimated profit", value: "$1,223,765", change: "+37.3%", primary: true },
      ],
    },
    conclusion: [
      {
        type: "p",
        text: "For this retailer, the perceived ceiling came down to what it was willing to trade for growth. Maintaining its previous return on ad spend and growing total profit were two different goals. By measuring what the business actually kept as orders grew, we could see the outcome that mattered to the team when it first came to us: **nearly 40% more profit, even at a lower return per advertising dollar.**",
      },
    ],
  },
  {
    slug: "fly-fishing-rod-manufacturer-profit-growth",
    vertical: "Fly fishing",
    platform: "Shopify",
    period: "Nov. 1, 2025 – Nov. 30, 2026",
    adSpend: "$152,774",
    headline: "How a fly fishing rod manufacturer grew profit 77% after years of flat growth",
    summary:
      "After more than 20 years in business, a fly fishing rod manufacturer came to ScaleAble with a frustrating problem. Growth had stalled for years under its previous agency. The team was willing to invest more in advertising, but its Google Ads campaigns routinely left budget unspent. Raising the budget made little difference when the campaigns were already spending below it.",
    heroMetric: {
      value: "+76.5%",
      label: "Estimated profit",
      caption: "$152,441 in estimated profit, $66,057 more than the previous period.",
    },
    image: {
      src: "/brand/fly-fishing-rod-manufacturer.png",
      alt: "ScaleAble dashboard for the fly fishing rod manufacturer showing $152,441 in estimated profit, $854,217 in revenue, 8,021 orders and $152,774 in ad spend",
      width: 1442,
      height: 697,
    },
    body: [
      {
        type: "p",
        text: "We changed how the brand bid on Google and how it allocated budget across audiences on Meta. Over the reporting period, the business generated **$152,441 in estimated profit, up $66,057 from the previous period**.",
      },
      { type: "h2", text: "Why Google Ads was leaving budget unspent" },
      {
        type: "p",
        text: "When we reviewed the account, we found that its return on ad spend (ROAS) targets were restricting where Google could bid competitively. Spend stayed concentrated on a narrow set of familiar searches. That gave the campaigns few opportunities to learn which broader searches or more specific, long-tail queries could also lead to a sale.",
      },
      {
        type: "p",
        text: "We relaxed the targets and gave the campaigns several months to gather conversion data across a wider range of searches. Then we reintroduced ROAS targets. With more purchase data to guide bidding, we were able to increase spend while setting higher return targets. The client finally had room to put more of its available budget to work.",
      },
      { type: "h2", text: "Giving each Meta campaign a clear audience" },
      {
        type: "p",
        text: "On Meta, the issue was audience overlap. Prospective customers, recent visitors, and existing buyers could each end up in multiple campaigns. That made it difficult to tell how much of the prospecting budget was actually reaching people who were new to the brand.",
      },
      {
        type: "p",
        text: "We restructured the prospecting, retargeting, and retention campaigns to reduce that overlap. With a clearer view of who each campaign reached, we could make more deliberate decisions about how much to invest in finding new anglers, bringing interested shoppers back, and reaching past customers.",
      },
    ],
    results: {
      heading: "The results",
      rows: [
        { label: "Estimated profit", value: "$152,441", change: "+76.5%", primary: true },
        { label: "Shopify revenue", value: "$854,217", change: "+79.3%" },
        { label: "Orders", value: "8,021", change: "+55.8%" },
        { label: "Average order value", value: "$106.50", change: "+15.1%" },
        { label: "Ad spend", value: "$152,774", change: "+121.2%" },
      ],
    },
    conclusion: [
      {
        type: "p",
        text: "For a brand that once struggled to spend its existing budget, ad investment more than doubled. Customers placed more orders and spent more per order. After accounting for that larger ad investment, product costs, fees, fulfillment, and other configured costs, the business earned **approximately 77% more profit**.",
      },
    ],
  },
  {
    slug: "outdoor-gear-apparel-store-profit-growth",
    vertical: "Outdoor gear & apparel",
    platform: "Shopify",
    period: "Feb. 13 – Apr. 26, 2026",
    adSpend: "$3,160",
    headline: "How a three-month-old outdoor gear and apparel store grew profit 108.5%",
    summary:
      "When this outdoor gear and apparel retailer came to ScaleAble, it had been in business for just three months. The store had already made its first sales. The next question was how much it could grow and how much of that growth it could keep after costs.",
    heroMetric: {
      value: "+108.5%",
      label: "Estimated profit",
      caption: "$13,670 in estimated profit, $7,114 more than the previous period.",
    },
    image: {
      src: "/brand/outdoor-gear-apparel.png",
      alt: "ScaleAble dashboard for the outdoor gear and apparel store showing $13,670 in estimated profit, $68,885 in revenue, 617 orders and $3,160 in ad spend",
      width: 1917,
      height: 942,
    },
    body: [
      {
        type: "p",
        text: "From February 13 through April 26, 2026, the store generated **$68,885 in revenue and $13,670 in estimated profit**. That was **$7,114 more profit than the previous period**, more than doubling what the business earned.",
      },
      { type: "h2", text: "Where the growth came from" },
      {
        type: "p",
        text: "Two things changed at the same time. The store received **617 orders**, nearly twice as many as in the previous period. Customers also spent more each time they checked out. Average order value rose from about **$72 to $112**, a 55.7% increase. Together, those gains helped the retailer more than triple its revenue.",
      },
      {
        type: "p",
        text: "For a store this young, the revenue figure told only part of the story. We looked at what remained after product costs and advertising. The store recorded **$55,215 in total costs**, including **$3,160 in ad spend**. Costs grew faster than revenue, so the store kept a smaller share of each sales dollar. Even at that lower margin, estimated profit rose from **$6,556 to $13,670**.",
      },
    ],
    results: {
      heading: "Results at a glance",
      rows: [
        { label: "Estimated profit", value: "$13,670", change: "+108.5%", primary: true },
        { label: "Shopify revenue", value: "$68,885", change: "+204.9%" },
        { label: "Orders", value: "617", change: "+95.9%" },
        { label: "Average order value", value: "$111.65", change: "+55.7%" },
      ],
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
