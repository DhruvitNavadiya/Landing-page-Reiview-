"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any },
    },
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-32 pb-16 overflow-hidden bg-gradient-to-b from-bg-secondary/40 via-bg-main to-bg-main">
      {/* Background patterns */}
      <div className="absolute inset-0 animated-grid-bg opacity-35 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary-blue/5 blur-[130px] pointer-events-none gpu-accelerated-glow" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent-cyan/5 blur-[100px] pointer-events-none gpu-accelerated-glow" />

      <div className="premium-container flex flex-col items-center justify-center text-center relative z-10 w-full">
        {/* Centered Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl flex flex-col items-center justify-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-white border border-border-blue text-primary-blue shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-blue animate-pulse" />
              Where Capital Meets Opportunity
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6.5xl font-bold tracking-tight text-text-main leading-tight md:leading-[1.1] text-center"
          >
            Connect Capital with <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-primary-blue via-accent-indigo to-accent-cyan bg-clip-text text-transparent">
              High-Growth
            </span>{" "}
            Opportunities
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg md:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto"
          >
            WikiCapital helps founders, business owners, and investors discover, evaluate, and connect around verified investment opportunities.
          </motion.p>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <Link href="#deals">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowUpRight className="w-4.5 h-4.5" />}
                  className="shadow-md shadow-primary-blue/15"
                >
                  Explore Deals
                </Button>
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link href="#investors">
                <Button variant="secondary" size="lg">
                  Find Investors
                </Button>
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Hero Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-border-default pt-8 w-full max-w-3xl justify-center text-center"
          >
            <div>
              <div className="text-2xl md:text-3.5xl font-bold text-primary-blue">
                <AnimatedCounter value="$2.5B+" />
              </div>
              <p className="text-xs md:text-sm text-text-muted mt-1 font-semibold">In Deals</p>
            </div>
            <div>
              <div className="text-2xl md:text-3.5xl font-bold text-primary-blue">
                <AnimatedCounter value="5,000+" />
              </div>
              <p className="text-xs md:text-sm text-text-muted mt-1 font-semibold">Investors</p>
            </div>
            <div>
              <div className="text-2xl md:text-3.5xl font-bold text-primary-blue">
                <AnimatedCounter value="$850M+" />
              </div>
              <p className="text-xs md:text-sm text-text-muted mt-1 font-semibold">Funded</p>
            </div>
            <div>
              <div className="text-2xl md:text-3.5xl font-bold text-primary-blue">
                <AnimatedCounter value="10" />
              </div>
              <p className="text-xs md:text-sm text-text-muted mt-1 font-semibold">Industry Sectors</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
