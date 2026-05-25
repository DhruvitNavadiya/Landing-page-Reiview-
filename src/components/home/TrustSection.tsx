"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TRUST_FEATURES } from "@/lib/constants";
import * as Icons from "lucide-react";

export default function TrustSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="section-spacing bg-bg-main relative overflow-hidden">
      {/* Background spotlights & mesh */}
      <div className="absolute inset-0 animated-grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-emerald-500/5 blur-[140px] pointer-events-none gpu-accelerated-glow" />

      <div className="premium-container relative z-10">
        <SectionHeading
          badge="Security & Compliance"
          title="Bank-Grade Trust. Safe Deal flow."
          subtitle="WikiCapital enforces strict compliance checks and encryption rules to ensure your capital metrics remain confidential."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
        >
          {TRUST_FEATURES.map((feature, idx) => {
            // Resolve Lucide icons dynamically
            const IconComponent = (Icons as any)[feature.icon] || Icons.Shield;
            
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group white-premium-card p-6 flex flex-col gap-4 hover:border-emerald-500/20 hover:shadow-emerald-500/5 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon wrapper */}
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                  <IconComponent className="w-5 h-5" />
                </div>
                
                {/* Text */}
                <div>
                  <h4 className="font-bold text-text-main text-base group-hover:text-emerald-700 transition-colors duration-200">
                    {feature.title}
                  </h4>
                  <p className="text-text-secondary text-xs mt-2 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
