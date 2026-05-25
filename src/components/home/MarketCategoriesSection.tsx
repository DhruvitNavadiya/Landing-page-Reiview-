"use client";

import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MARKET_CATEGORIES } from "@/lib/constants";

export default function MarketCategoriesSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="section-spacing bg-bg-main relative overflow-hidden">
      {/* Mesh grid & spots */}
      <div className="absolute inset-0 animated-grid-bg opacity-30 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-primary-blue/5 blur-[130px] pointer-events-none gpu-accelerated-glow" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-accent-cyan/5 blur-[130px] pointer-events-none gpu-accelerated-glow" />

      <div className="premium-container relative z-10">
        <SectionHeading
          badge="Market Categories"
          title="Browse Opportunities by Sector"
          subtitle="Discover curated investment portfolios across multi-asset private market classes."
        />

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-12"
        >
          {MARKET_CATEGORIES.map((category) => {
            // Dynamically get Lucide Icon
            const IconComponent = (Icons as any)[category.icon] || Icons.HelpCircle;

            return (
              <motion.div
                key={category.id}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group cursor-pointer white-premium-card p-6 flex flex-col justify-between gap-6 hover:border-primary-blue/30 hover:shadow-card-strong col-span-1"
              >
                <div className="flex flex-col gap-4">
                  {/* Icon & Count Row */}
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-xl bg-bg-secondary flex items-center justify-center text-primary-blue group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-primary-blue bg-bg-secondary px-2 py-0.5 rounded-full">
                      {category.count}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <div>
                    <h4 className="font-bold text-text-main text-base group-hover:text-primary-blue transition-colors duration-200">
                      {category.name}
                    </h4>
                    <p className="text-text-secondary text-xs mt-1.5 leading-relaxed">
                      {category.desc}
                    </p>
                  </div>
                </div>

                {/* Arrow Link on hover */}
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-primary-blue opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                  <span>Browse Category</span>
                  <Icons.ArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
