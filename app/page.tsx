import site from "@/data/site.json";
import CategoriesSection from "@/components/CategoriesSection";
import BackToTop from "@/components/BackToTop";
import ConversionFooter from "@/components/ConversionFooter";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import OEPromiseSection from "@/components/OEPromiseSection";
import ProductsSection from "@/components/ProductsSection";
import DeferredScrollTransitions from "@/components/DeferredScrollTransitions";
import SearchSection from "@/components/SearchSection";
import StatsBrandsSection from "@/components/StatsBrandsSection";
import DeferredTelemetry from "@/components/DeferredTelemetry";
import TrustSection from "@/components/TrustSection";
import WorkflowSection from "@/components/WorkflowSection";
import { SectionHeading } from "@/components/Shared";

export default function SpareLabLandingPage() {
  return (
    <>
      <DeferredScrollTransitions />
      <div className="page-backdrop" aria-hidden="true" />
      <main id="top" className="relative z-[1]">
        <Header />
        <HeroSection />
        <StatsBrandsSection />
        <TrustSection />
        <SearchSection />
        <ProductsSection />
        <OEPromiseSection />
        <WorkflowSection />
        <section
          className="telemetry-section page-container relative z-[1]"
          data-cinematic-section
        >
          <SectionHeading {...site.telemetryHeading} />
          <DeferredTelemetry />
        </section>
        <CategoriesSection />
        <ConversionFooter />
      </main>
      <BackToTop />
    </>
  );
}
