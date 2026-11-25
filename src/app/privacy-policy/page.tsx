import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/marketing/PageHero";
import { Section, Shell } from "@/components/ui/Section";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How ScaleAble handles information about website visitors, merchants, their authorized team members, and customers whose purchases appear in a connected Shopify store.",
  path: "/privacy-policy",
});

const LAST_UPDATED = "November 25, 2026";

function Email() {
  return (
    <a
      href={`mailto:${siteConfig.contactEmail}`}
      className="font-medium text-brand-700 underline-offset-4 hover:underline"
    >
      {siteConfig.contactEmail}
    </a>
  );
}

function P({ lead, children }: { lead?: string; children: ReactNode }) {
  return (
    <p className="text-[0.95rem] leading-relaxed text-ink-900/70">
      {lead ? <strong className="font-semibold text-ink-900">{lead} </strong> : null}
      {children}
    </p>
  );
}

type PolicySection = {
  title: string;
  body: ReactNode;
};

const sections: PolicySection[] = [
  {
    title: "Information we receive from Shopify",
    body: (
      <>
        <P>
          When a merchant installs ScaleAble, Shopify grants the app access to the categories of
          information shown during installation.
        </P>
        <P lead="Store and owner information.">
          Shopify makes the store identifier, domain, and store owner&rsquo;s name, email address,
          phone number, and physical address available through the app&rsquo;s permissions. We use
          store and account identifiers to connect the correct shop with its dashboard.
        </P>
        <P lead="Products and inventory.">
          We use product and variant identifiers, inventory and catalog information, and available
          unit costs to match sales to products and calculate product-level margins.
        </P>
        <P lead="Orders and reports.">
          The app can access historical orders and Shopify reports. We use sales dates, items sold,
          quantities, prices, discounts, returns, refunds, and available sales-channel information
          to calculate revenue and compare performance across periods.
        </P>
        <P lead="Customer information available through Shopify.">
          Shopify lists customer names, email addresses, phone numbers, physical addresses,
          geolocation, IP addresses, and browser and operating-system information among the data
          accessible under the app&rsquo;s permissions. ScaleAble&rsquo;s profit calculations use
          transaction figures such as quantities, sales, refunds, and costs.
        </P>
        <P>
          When we process a shopper&rsquo;s information to provide a merchant&rsquo;s dashboard, we
          do so on the merchant&rsquo;s behalf. The merchant&rsquo;s own privacy policy explains how
          that store handles purchases, fulfillment, customer service, and marketing.
        </P>
      </>
    ),
  },
  {
    title: "Information you provide or connect",
    body: (
      <>
        <P lead="Website inquiries and bookings.">
          When you request a free profit analysis, book a call, or contact us, we receive the
          details you submit. These can include your name, work email, store URL, monthly
          advertising spend, advertising platforms, and a description of your business goals. We
          use them to answer your inquiry, prepare the analysis you requested, arrange a meeting,
          and follow up about that request.
        </P>
        <P lead="Merchant accounts and cost settings.">
          We receive information that you or your team enter into ScaleAble, including product
          costs, estimated margins, payment processing fees, shipping subsidies, packaging and
          fulfillment costs, and reporting preferences. We use those inputs to calculate the
          figures in your dashboard. For example, a shipping cost you enter reduces the
          contribution profit shown for the relevant sales.
        </P>
        <P lead="Advertising integrations.">
          If you connect Google Ads or Meta Ads, we receive account identifiers, authorization
          credentials, and the advertising data made available by the permissions you grant. This
          can include spend, campaign information, and performance metrics. We use these records to
          compare advertising costs and results with Shopify sales. If you separately engage us to
          manage advertising, we also use the accounts and information you authorize to deliver
          that service and calculate agreed fees.
        </P>
        <P lead="Support and billing.">
          When you contact us about your account or pay for a service, we may receive
          correspondence, subscription or invoice details, payment status, and information needed
          to resolve the issue or administer the account.
        </P>
      </>
    ),
  },
  {
    title: "Website activity and cookies",
    body: (
      <>
        <P>
          When you visit the website or use the app, our hosting and application services may
          receive technical information such as your IP address, browser type, requested page,
          access time, and error details. We use this information to deliver pages, maintain
          sessions, diagnose problems, and protect the service.
        </P>
        <P>
          Cookies and similar browser storage may be used to keep you signed in or remember
          settings. You can manage cookies through your browser. Blocking session cookies may
          prevent parts of the app from working. If you follow a link to an external service, such
          as Google&rsquo;s appointment scheduling page, that provider handles activity on its
          service under its own privacy policy.
        </P>
      </>
    ),
  },
  {
    title: "How we use and share information",
    body: (
      <>
        <P>
          We use information to operate the website and app, keep integrations working, provide
          reports and requested services, communicate with you, troubleshoot errors, maintain
          security, and meet accounting or legal obligations.
        </P>
        <P>We share information with the parties involved in providing those services:</P>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-[0.95rem] leading-relaxed text-ink-900/70">
          <li>
            The merchant and its authorized users receive access to the reports and settings for
            their store.
          </li>
          <li>
            Infrastructure providers, including Vercel for hosting and Supabase for database
            services, process information used to operate the website and dashboard.
          </li>
          <li>
            Connected platforms, including Shopify, Google, and Meta, exchange information with
            ScaleAble when a merchant installs the app, authorizes an integration, or requests work
            in a connected account.
          </li>
          <li>
            Communication, scheduling, and billing providers process the information needed to
            deliver messages, arrange appointments, or administer payments for services you
            request.
          </li>
        </ul>
        <P>
          We may also disclose information when required by law, in response to a valid legal
          request, or when reasonably necessary to investigate misuse or protect the rights and
          security of merchants, users, or ScaleAble.
        </P>
      </>
    ),
  },
  {
    title: "Retention, disconnection, and deletion",
    body: (
      <>
        <P>
          We retain merchant account information, cost settings, and historical reporting data as
          needed to provide the service and its period-over-period comparisons. We retain inquiry
          and support records as needed to respond and follow up. Billing records may be kept
          longer where required for accounting, tax, or dispute resolution.
        </P>
        <P>
          Uninstalling the Shopify app ends its authorized access to your store through that
          installation. You can also revoke a Google Ads or Meta Ads connection through the
          relevant platform. To request deletion of information already held by ScaleAble, email{" "}
          <Email /> and identify your store or account. We handle Shopify requests for access to or
          deletion of merchant and customer data in accordance with applicable Shopify
          requirements. Where we must retain particular records by law, we limit their use to the
          reason for retention.
        </P>
      </>
    ),
  },
  {
    title: "Your privacy rights",
    body: (
      <>
        <P>
          Depending on where you live, you may have the right to access, correct, delete, or obtain
          a copy of personal information, restrict or object to certain processing, withdraw
          consent where processing relies on consent, or complain to a data protection authority.
        </P>
        <P>
          If you use ScaleAble or have contacted us directly, send your request to <Email />.
          Include the email or store domain associated with your request so we can locate the
          relevant records. We may ask for information needed to verify your identity or authority.
        </P>
        <P>
          If you bought something from a Shopify merchant, contact that store first. The merchant
          can identify your order and submit a privacy request to us through Shopify. If you
          contact us directly, include the store name or domain so we can route your request.
          Please leave payment card details and passwords out of your message.
        </P>
      </>
    ),
  },
  {
    title: "International processing",
    body: (
      <P>
        ScaleAble and its providers may process information in the United States and other
        countries where the services operate. When applicable law requires a legal basis for
        processing, we rely on performing our agreement with you, taking steps you request before
        entering an agreement, our legitimate interests in operating and securing the service,
        compliance with legal obligations, or your consent, depending on the activity. You can
        contact us about the processing or transfer of your information.
      </P>
    ),
  },
  {
    title: "Changes and contact",
    body: (
      <>
        <P>
          We may update this policy when our services, providers, or privacy practices change. We
          will publish the revised policy on this page and update the date above.
        </P>
        <P>
          For privacy questions, requests, or complaints, contact ScaleAble at <Email />.
        </P>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <PageHero
        eyebrow="Legal"
        title="ScaleAble Privacy Policy"
        meta={[
          { label: "Last updated", value: LAST_UPDATED },
          { label: "Privacy requests", value: siteConfig.contactEmail },
        ]}
      />

      <Section tone="mist" size="md">
        <Shell>
          <article className="mx-auto flex max-w-3xl flex-col gap-10">
            <div className="flex flex-col gap-3">
              <P>
                ScaleAble provides ScaleAble: Profit Dashboard, a Shopify app that helps merchants
                understand how product costs, advertising spend, and operating expenses affect
                profit. We also operate www.scaleableapp.com, where businesses can request a profit
                analysis, contact us, or inquire about managed advertising services.
              </P>
              <P>
                This policy explains how ScaleAble handles information about website visitors,
                merchants, their authorized team members, and customers whose purchases appear in a
                connected Shopify store. For questions or privacy requests, email <Email />.
              </P>
            </div>

            {sections.map((section) => (
              <section key={section.title} className="flex flex-col gap-3">
                <h2 className="text-[1.25rem] font-semibold leading-snug text-ink-900">
                  {section.title}
                </h2>
                {section.body}
              </section>
            ))}
          </article>
        </Shell>
      </Section>
    </>
  );
}
