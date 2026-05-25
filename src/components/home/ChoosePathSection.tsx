"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Landmark, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GradientBorderCard } from "@/components/ui/GradientBorderCard";

export default function ChoosePathSection() {
  const paths = [
    {
      title: "For Companies",
      desc: "Raise capital, showcase your business, and connect with verified investors.",
      cta: "Start Raising Capital",
      href: "#raise-capital",
      icon: Rocket,
      color: "from-blue-600 to-indigo-600",
      bgAccent: "rgba(29, 78, 216, 0.05)",
    },
    {
      title: "For Investors",
      desc: "Discover curated startups, businesses, and acquisition opportunities.",
      cta: "Explore Opportunities",
      href: "#explore-deals",
      icon: Landmark,
      color: "from-indigo-600 to-cyan-500",
      bgAccent: "rgba(79, 70, 229, 0.05)",
    },
    {
      title: "For Business Buyers",
      desc: "Find acquisition-ready businesses and private market opportunities.",
      cta: "View Businesses for Sale",
      href: "#business-for-sale",
      icon: Building2,
      color: "from-cyan-500 to-emerald-500",
      bgAccent: "rgba(56, 189, 248, 0.05)",
    },
  ];

  return (
    <section id="path" className="section-spacing bg-bg-main relative">
      <div className="premium-container relative z-10">
        <SectionHeading
          badge="Choose Your Path"
          title="Direct Connections, Structured for Growth"
          subtitle="WikiCapital bridges the gap between capital requests and vetted deployment strategies."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {paths.map((path, idx) => {
            const Icon = path.icon;
            return (
              <motion.div
                key={path.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.01 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <GradientBorderCard className="h-full">
                  <div className="flex flex-col h-full justify-between gap-8">
                    <div className="flex flex-col gap-5">
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-2xl bg-bg-secondary flex items-center justify-center text-primary-blue shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>

                      {/* Header */}
                      <h3 className="text-xl md:text-2xl font-bold text-text-main">
                        {path.title}
                      </h3>
                      
                      <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                        {path.desc}
                      </p>
                    </div>

                    {/* CTA */}
                    <div className="pt-4 border-t border-border-default/50">
                      <a
                        href={path.href}
                        className="inline-flex items-center text-sm font-semibold text-primary-blue hover:text-blue-700 transition-colors duration-200 group/link"
                      >
                        <span>{path.cta}</span>
                        <ArrowRight className="w-4 h-4 ml-2 transform group-hover/link:translate-x-1.5 transition-transform duration-300" />
                      </a>
                    </div>
                  </div>
                </GradientBorderCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
