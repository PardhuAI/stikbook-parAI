import type { Metadata } from "next";
import { SITE } from "@/lib/content/site";

const SITE_DESCRIPTION =
  "Stikbook unifies social media, e-commerce, and child safety in one platform. AI-moderated short videos, integrated marketplace, and parental controls.";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? SITE.url;
const SITE_NAME = SITE.name;
const SITE_HANDLE = "@stikbookinc";

type BuildMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
  image = "/og/default.png",
  noIndex = false,
}: BuildMetadataInput = {}): Metadata {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Unifying Social, Commerce, and Child Safety`;
  const fullUrl = new URL(path, SITE_URL).toString();
  const fullImage = new URL(image, SITE_URL).toString();

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: fullUrl },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: fullUrl,
      images: [{ url: fullImage, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [fullImage],
      creator: SITE_HANDLE,
      site: SITE_HANDLE,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
