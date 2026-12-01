import type { Metadata } from "next";
import { HomeExperience } from "@/components/experience/HomeExperience";
import { HomeCta } from "@/components/home/HomeCta";
import { HomeMaterial } from "@/components/home/HomeMaterial";
import { HomeProducts } from "@/components/home/HomeProducts";
import { HomeProjects } from "@/components/home/HomeProjects";
import { HomeWhyUs } from "@/components/home/HomeWhyUs";
import { HomeXray } from "@/components/home/HomeXray";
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
      <HomeExperience />
      <HomeXray />
      <HomeMaterial />
      <HomeProducts />
      <HomeProjects />
      <HomeWhyUs />
      <HomeCta />
    </>
  );
}
