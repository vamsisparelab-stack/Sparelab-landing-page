"use client";

import { Fragment, type ReactNode } from "react";
import { useLanding } from "@/components/LandingProvider";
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
  const landing = useLanding();
  const sections: Record<string, ReactNode> = {
    navigation: <Header />,
    hero: <HeroSection />,
    network: <StatsBrandsSection />,
    trust: <TrustSection />,
    search: <SearchSection />,
    products: <ProductsSection />,
    "oe-promise": <OEPromiseSection />,
    workflow: <WorkflowSection />,
    telemetry: (
      <section className="telemetry-section page-container relative z-[1]" data-cinematic-section>
        <SectionHeading {...landing.site.telemetryHeading} />
        <DeferredTelemetry />
      </section>
    ),
    categories: <CategoriesSection />,
    footer: <ConversionFooter />,
    backToTop: <BackToTop />,
  };

  return (
    <>
      <DeferredScrollTransitions />
      <div className="page-backdrop" aria-hidden="true" />
      <main id="top" className="relative z-[1]">
        {landing.layout.sections.map(name => (
          <Fragment key={name}>{sections[name]}</Fragment>
        ))}
      </main>
    </>
  );
}
