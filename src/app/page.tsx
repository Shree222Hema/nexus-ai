import { HeroSection } from "@/components/hero-section";
import { FeatureGrid } from "@/components/feature-grid";
import { SolutionsSection } from "@/components/solutions-section";
import { AIPlayground } from "@/components/ai-playground";
import { TestimonialsSection } from "@/components/testimonials-section";
import { PricingSection } from "@/components/pricing-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <FeatureGrid />
      <SolutionsSection />
      <AIPlayground />
      <TestimonialsSection />
      <PricingSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
