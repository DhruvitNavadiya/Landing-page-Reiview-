"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Filter } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FEATURED_OPPORTUNITIES } from "@/lib/constants";
import OpportunityCard from "./OpportunityCard";

// --- Animation Variants ---

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(6px)",
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: {
    opacity: 0,
    y: -15,
    filter: "blur(4px)",
    scale: 0.97,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 1, 1] as const,
    },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: 0.1,
    },
  },
};

export default function FeaturedOpportunities() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Technology", "Healthcare", "Energy", "Manufacturing"];

  const filteredDeals = filter === "All"
    ? FEATURED_OPPORTUNITIES
    : FEATURED_OPPORTUNITIES.filter(deal => deal.category === filter);

  return (
    <section id="deals" className="section-spacing bg-bg-secondary/30 relative overflow-hidden">
      {/* Anchor for business-for-sale */}
      <div id="business-for-sale" className="absolute top-0 left-0" />
      {/* Background spotlights */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary-blue/5 blur-[120px] pointer-events-none gpu-accelerated-glow" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] rounded-full bg-accent-cyan/5 blur-[100px] pointer-events-none gpu-accelerated-glow" />

      <div className="premium-container relative z-10">
        <SectionHeading
          badge="Featured Opportunities"
          title="Explore Premium Private Market Deals"
          subtitle="Discover curated startup investments, profitable business acquisitions, and real estate offerings."
        />

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <div className="flex items-center gap-1.5 text-xs text-text-muted mr-2 font-semibold uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative px-4 py-2 rounded-full text-xs font-semibold border transition-colors duration-300 cursor-pointer ${
                filter === cat
                  ? "text-white border-transparent"
                  : "bg-white text-text-secondary border-border-default hover:bg-bg-secondary"
              }`}
            >
              {/* Sliding active pill indicator */}
              {filter === cat && (
                <motion.span
                  layoutId="activeFilter"
                  className="absolute inset-0 rounded-full bg-primary-blue shadow-sm"
                  style={{ zIndex: -1 }}
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
              {cat === "All" ? "All Deals" : cat}
            </button>
          ))}
        </div>

        {/* Opportunities Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredDeals.map((deal) => (
              <motion.div
                layout
                key={deal.id}
                variants={itemVariants}
              >
                <OpportunityCard opportunity={deal} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          variants={ctaVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <Button
            variant="secondary"
            size="lg"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Explore Marketplace Deal Flow
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
