import { HeroSection } from "@/components/sections/hero";
import { BenefitsSection } from "@/components/sections/benefits";
import { FormatsSection } from "@/components/sections/formats";
import { StepsSection } from "@/components/sections/steps";
import { FinalCtaSection } from "@/components/sections/final-cta";
import { SiteFooter } from "@/components/layout/site-footer";

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <BenefitsSection />
      <FormatsSection />
      <StepsSection />
      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
