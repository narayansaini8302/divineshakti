export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://divineshakti.co.in";
export const DEFAULT_OG_IMAGE = "/logo/divine-shakti-logo.jpg";

export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  image = DEFAULT_OG_IMAGE,
}) {
  const fullTitle = title.includes("DivineShakti") ? title : `${title} | DivineShakti`;

  return {
    title,
    description,
    keywords: [
      "DivineShakti",
      "Divine Shakti Labour Solution Pvt. Limited",
      "manpower services India",
      "industrial staffing",
      "facility management",
      "material supply",
      "bulk procurement",
      "forklift rental and repair",
      ...keywords,
    ],
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "Divine Shakti Labour Solution Pvt. Limited",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
