import type { Metadata } from "next";
import { HomeCta } from "@/components/home/HomeCta";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { HomeProducts } from "@/components/home/HomeProducts";
import { HomeProjects } from "@/components/home/HomeProjects";
import { HomeWhyUs } from "@/components/home/HomeWhyUs";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} | ${siteConfig.tagline}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeProducts />
      <HomeProjects />
      <HomeWhyUs />
      <HomeCta />
    </>
  );
}
