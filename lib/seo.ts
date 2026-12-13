import type { Metadata } from "next";
import { brand } from "@/lib/media";
import {
  brandSystems,
  contactInfo,
  getSiteUrl,
  productCategories,
  siteConfig,
} from "@/lib/site";

const ogImage = {
  url: brand.og.src,
  width: brand.og.width,
  height: brand.og.height,
  alt: brand.og.alt,
} as const;

type PageSeo = {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is, without the layout template. */
  absolute?: boolean;
};

export function buildMetadata({
  title,
  description,
  path,
  absolute,
}: PageSeo): Metadata {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: contactInfo.streetAddress,
    postalCode: contactInfo.postalCode,
    addressLocality: contactInfo.district,
    addressRegion: contactInfo.city,
    addressCountry: "TR",
  };
}

function schemaDay(day: string) {
  return `https://schema.org/${day}`;
}

/** LocalBusiness + Organization graph. Only fields verified in lib/site.ts. */
export function structuredData() {
  const url = getSiteUrl();
  const organizationId = `${url}/#organization`;
  const businessId = `${url}/#localbusiness`;
  const logoUrl = `${url}${brand.lockupHeader.src}`;
  const imageUrl = `${url}${brand.og.src}`;
  const address = postalAddress();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.name,
        url,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        foundingDate: String(siteConfig.foundedYear),
        foundingLocation: {
          "@type": "Place",
          name: siteConfig.foundedIn,
          address,
        },
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
          width: brand.lockupHeader.width,
          height: brand.lockupHeader.height,
        },
        image: imageUrl,
        email: contactInfo.email,
        telephone: contactInfo.phones[0].tel,
        address,
        brand: {
          "@type": "Brand",
          name: siteConfig.name,
        },
      },
      {
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
        "@id": businessId,
        name: siteConfig.name,
        url,
        description: siteConfig.description,
        image: imageUrl,
        logo: logoUrl,
        parentOrganization: { "@id": organizationId },
        telephone: contactInfo.phones[0].tel,
        email: contactInfo.email,
        address,
        foundingDate: String(siteConfig.foundedYear),
        areaServed: [
          { "@type": "AdministrativeArea", name: siteConfig.serviceRegion },
          { "@type": "AdministrativeArea", name: contactInfo.city },
          { "@type": "AdministrativeArea", name: contactInfo.district },
        ],
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.mapsQuery)}`,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(
              schemaDay,
            ),
            opens: contactInfo.workingHours.weekdayOpens,
            closes: contactInfo.workingHours.weekdayCloses,
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: schemaDay("Saturday"),
            opens: contactInfo.workingHours.saturdayOpens,
            closes: contactInfo.workingHours.saturdayCloses,
          },
        ],
        contactPoint: contactInfo.phones.map((phone) => ({
          "@type": "ContactPoint",
          telephone: phone.tel,
          contactType: "customer service",
          areaServed: "TR",
          availableLanguage: ["Turkish"],
        })),
        knowsAbout: [
          "alüminyum doğrama",
          "PVC doğrama",
          "cephe sistemleri",
          ...brandSystems.map((item) => item.name),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: siteConfig.mainBusiness,
          itemListElement: productCategories.map((category) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: category.title,
              description: category.description,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: siteConfig.name,
        inLanguage: "tr-TR",
        description: siteConfig.description,
        publisher: { "@id": organizationId },
      },
    ],
  };
}
