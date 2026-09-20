import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import StatsSection from "@/components/sections/StatsSection";
import AboutSection from "@/components/sections/AboutSection";
import WhyUsSection from "@/components/sections/WhyUsSection";
import CatalogSection from "@/components/sections/CatalogSection";
import CTASection from "@/components/sections/CTASection";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Science Publications (SP) is an academic book publisher based in Jaipur, India, established in 1983. Browse our catalog of school textbooks for Nursery through Grade 12.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Reveal>
        <StatsSection />
      </Reveal>
      <Reveal>
        <AboutSection />
      </Reveal>
      <Reveal>
        <WhyUsSection />
      </Reveal>
      <Reveal>
        <CatalogSection />
      </Reveal>
      <Reveal>
        <CTASection />
      </Reveal>
    </>
  );
}
