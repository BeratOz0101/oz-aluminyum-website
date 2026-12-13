import type { Metadata } from "next";
import { HomeCta } from "@/components/home/HomeCta";
import { HomeFacade } from "@/components/home/HomeFacade";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeProducts } from "@/components/home/HomeProducts";
import { HomeProjects } from "@/components/home/HomeProjects";
import { HomeTrust } from "@/components/home/HomeTrust";
import { HomeWhyUs } from "@/components/home/HomeWhyUs";
import { HomeXray } from "@/components/home/HomeXray";
import { buildMetadata } from "@/lib/seo";
import { defaultTitle, siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: defaultTitle,
  description: siteConfig.description,
  path: "/",
  absolute: true,
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeFacade />
      <HomeTrust />
      <HomeXray />
      <HomeProducts />
      <HomeProjects />
      <HomeWhyUs />
      <HomeCta />
    </>
  );
}
