import { Hero } from "@/components/Hero";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { CTASection } from "@/components/CTASection";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <PortfolioGrid />
      <Services />
      <Process />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTASection />
    </div>
  );
}
