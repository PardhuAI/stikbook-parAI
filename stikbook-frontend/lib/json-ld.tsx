import type { ReactNode } from "react";
import Script from "next/script";
import { SITE } from "@/lib/content/site";

type JsonLdProps = {
  data: Record<string, unknown>;
  id: string;
};

export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <Script
      id={id}
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
    foundingLocation: SITE.headquarters,
    foundingDate: String(SITE.foundedYear),
    sameAs: [
      "https://www.instagram.com/stikbookinc/",
      "https://ca.linkedin.com/company/stikbook",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
  };
}

export function jobPostingJsonLd(job: {
  title: string;
  team: string;
  location: string;
  compRange: string;
  summary: string;
  applyHref: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    datePosted: new Date().toISOString().split("T")[0],
    employmentType: "FULL_TIME",
    industry: "Technology",
    hiringOrganization: {
      "@type": "Organization",
      name: SITE.name,
      sameAs: SITE.url,
    },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "INR",
      value: { "@type": "QuantitativeValue", value: job.compRange, unitText: "YEAR" },
    },
    applicantContact: { "@type": "ContactPoint", email: SITE.email },
    jobApplyLink: job.applyHref,
  };
}

export function jobPostingsListJsonLd(jobs: Parameters<typeof jobPostingJsonLd>[0][]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: jobs.map((j, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: jobPostingJsonLd(j),
    })),
  };
}
