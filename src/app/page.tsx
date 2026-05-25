"use client";

import React from "react";
import { useLenis } from "@/hooks/useLenis";

// Import homepage sections
import HeroSection from "@/components/home/HeroSection";
import TrustLogoStrip from "@/components/home/TrustLogoStrip";
import ChoosePathSection from "@/components/home/ChoosePathSection";
import FeaturedOpportunities from "@/components/home/FeaturedOpportunities";
import MarketCategoriesSection from "@/components/home/MarketCategoriesSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import DashboardPreview from "@/components/home/DashboardPreview";
import InvestorMatchingSection from "@/components/home/InvestorMatchingSection";
import TrustSection from "@/components/home/TrustSection";
import AnalyticsInsightsSection from "@/components/home/AnalyticsInsightsSection";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  // Initialize Lenis Smooth Scroll client-side
  useLenis();

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trust Logo Strip */}
      <TrustLogoStrip />

      {/* 3. Choose Your Path */}
      <ChoosePathSection />

      {/* 4. Featured Opportunities */}
      <FeaturedOpportunities />

      {/* 5. Market Categories Grid */}
      <MarketCategoriesSection />

      {/* 6. How It Works (Scroll Storytelling Pinned Section) */}
      <HowItWorksSection />

      {/* 7. Dashboard Preview Mockup */}
      <DashboardPreview />

      {/* 8. Investor Matching Node Visual */}
      <InvestorMatchingSection />

      {/* 9. Security & Trust features */}
      <TrustSection />

      {/* 10. Analytics & Insights */}
      <AnalyticsInsightsSection />

      {/* 13. Final CTA conversion panel */}
      <FinalCTA />
    </div>
  );
}
