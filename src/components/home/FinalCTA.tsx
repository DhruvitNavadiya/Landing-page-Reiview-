"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { FloatingCard } from "@/components/ui/FloatingCard";
import { MagneticButton } from "@/components/ui/MagneticButton";

/* ─── Animation Variants ─── */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const headingLineVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const buttonVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 120, damping: 14 },
  },
};

const floatingCardLeft = {
  hidden: { opacity: 0, x: -80, y: 20, scale: 0.85 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 70, damping: 16, delay: 0.5 },
  },
};

const floatingCardRight = {
  hidden: { opacity: 0, x: 80, y: 20, scale: 0.85 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 70, damping: 16, delay: 0.7 },
  },
};

const glowRingVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: [0, 0.5, 0],
    scale: [0.8, 1.6, 2.0],
    transition: {
      duration: 2.4,
      ease: "easeOut" as const,
      repeat: Infinity,
      repeatDelay: 1.2,
    },
  },
};

const iconBadgeVariants = {
  hidden: { opacity: 0, scale: 0.5, rotate: -15 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring" as const, stiffness: 180, damping: 14 },
  },
};

export default function FinalCTA() {
  return (
    <section id="get-started" className="section-spacing bg-bg-main relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-blue/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent-cyan/10 blur-[90px] pointer-events-none" />

      <div className="premium-container max-w-5xl relative z-10">
        
        {/* Large Glowing CTA Card Container */}
        <div className="relative rounded-[32px] overflow-hidden p-8 md:p-16 text-center border border-border-blue/50 bg-gradient-to-tr from-white via-bg-secondary/20 to-white shadow-2xl">
          
          {/* Grid bg inside card */}
          <div className="absolute inset-0 animated-grid-bg opacity-25 pointer-events-none" />

          {/* Floating cards for design pop — fly in from edges */}
          <motion.div
            variants={floatingCardLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <FloatingCard duration={5} yOffset={8} className="absolute left-[8%] top-[15%] hidden md:block">
              <div className="bg-white border border-border-default rounded-xl p-3 shadow-md flex items-center gap-2 text-[10px] font-bold text-text-secondary">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>KYC Approved</span>
              </div>
            </FloatingCard>
          </motion.div>

          <motion.div
            variants={floatingCardRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <FloatingCard duration={6} yOffset={10} delay={0.5} className="absolute right-[8%] bottom-[20%] hidden md:block">
              <div className="bg-white border border-border-default rounded-xl p-3 shadow-md flex items-center gap-2 text-[10px] font-bold text-text-secondary">
                <Sparkles className="w-4 h-4 text-primary-blue" />
                <span>98% Match Score</span>
              </div>
            </FloatingCard>
          </motion.div>

          {/* Main Content — staggered reveal container */}
          <motion.div
            className="relative z-10 max-w-2xl mx-auto flex flex-col items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            
            {/* Small icon badge with glow ring pulse */}
            <motion.div variants={itemVariants} className="relative mb-6">
              {/* Glow ring pulse */}
              <motion.div
                variants={glowRingVariants}
                className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary-blue/40 to-accent-cyan/40 pointer-events-none"
              />
              <motion.div
                variants={iconBadgeVariants}
                className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary-blue to-accent-cyan flex items-center justify-center shadow-lg shadow-primary-blue/20 text-white relative z-10"
              >
                <ShieldCheck className="w-6 h-6" />
              </motion.div>
            </motion.div>

            {/* Heading — line-by-line reveal */}
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-text-main leading-tight">
                <motion.span
                  className="inline-block"
                  variants={headingLineVariants}
                >
                  Ready to Discover Your{" "}
                </motion.span>
                <br className="hidden sm:inline" />
                <motion.span
                  className="inline-block"
                  variants={headingLineVariants}
                >
                  Next Opportunity?
                </motion.span>
              </h2>
            </motion.div>

            {/* Subtitle — fade up with delay after heading */}
            <motion.p
              variants={itemVariants}
              className="mt-4 text-sm md:text-base text-text-secondary leading-relaxed max-w-md"
            >
              Join WikiCapital and connect directly with the right capital targets, companies, and verified private investors.
            </motion.p>

            {/* CTAs — slide up with spring stagger */}
            <motion.div
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.12, delayChildren: 0.05 },
                },
              }}
              className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center"
            >
              <motion.div variants={buttonVariants}>
                <MagneticButton>
                  <Link href="#get-started">
                    <Button
                      variant="primary"
                      size="lg"
                      icon={<ArrowUpRight className="w-4.5 h-4.5" />}
                      className="shadow-md shadow-primary-blue/15 w-full sm:w-auto"
                    >
                      Get Started Now
                    </Button>
                  </Link>
                </MagneticButton>
              </motion.div>
              <motion.div variants={buttonVariants}>
                <MagneticButton>
                  <Link href="#deals">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                      Explore Deals
                    </Button>
                  </Link>
                </MagneticButton>
              </motion.div>
            </motion.div>

            {/* Micro details — fade in */}
            <motion.p
              variants={itemVariants}
              className="text-[10px] text-text-muted mt-6 font-medium"
            >
              No credit card required. Free account setup takes less than 3 minutes.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
