import { Ecosystem } from "@/components/sections/Ecosystem";
import { FinalCta } from "@/components/sections/FinalCta";
import { Founder } from "@/components/sections/Founder";
import { Hero } from "@/components/sections/Hero";
import { Intelligence } from "@/components/sections/Intelligence";
import { PricingSection } from "@/components/sections/PricingSection";
import { Showcase } from "@/components/sections/Showcase";
import { WhyForme } from "@/components/sections/WhyForme";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ecosystem />
      <WhyForme />
      <Showcase />
      <Intelligence />
      <Founder />
      <PricingSection />
      <FinalCta />
    </>
  );
}
