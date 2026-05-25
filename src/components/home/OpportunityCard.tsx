"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { ShieldCheck, MapPin, Eye, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ResponsiveContainer, AreaChart, Area } from "recharts";
import { Opportunity } from "@/lib/constants";

// ── useCountUp hook ─────────────────────────────────────────────────────────
// Animates a number from 0 to `target` over `duration` ms using rAF.
// Returns the current display value. Triggered by `start` boolean.
function useCountUp(target: number, start: boolean, duration = 1400): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf: number;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic for natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);

  return value;
}

// ── Parse amount string ─────────────────────────────────────────────────────
// Extracts the numeric value and rebuilds the display string with an animated number.
// e.g. "Seeking $3.0M" → { prefix: "Seeking $", num: 3.0, suffix: "M" }
function parseAmount(amount: string): {
  prefix: string;
  num: number;
  suffix: string;
  decimals: number;
} {
  const match = amount.match(/^(.*?\$)([\d,.]+)([A-Za-z]*)$/);
  if (!match) return { prefix: "", num: 0, suffix: "", decimals: 0 };
  const rawNum = match[2].replace(/,/g, "");
  const decimals = rawNum.includes(".") ? rawNum.split(".")[1].length : 0;
  return {
    prefix: match[1],
    num: parseFloat(rawNum),
    suffix: match[3],
    decimals,
  };
}

// ── useCountUpFloat hook ────────────────────────────────────────────────────
// Same as useCountUp but for floats, returns a string with fixed decimals.
function useCountUpFloat(
  target: number,
  decimals: number,
  start: boolean,
  duration = 1400
): string {
  const [value, setValue] = useState("0");

  useEffect(() => {
    if (!start) return;
    let raf: number;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue((eased * target).toFixed(decimals));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, decimals, start, duration]);

  return value;
}

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export default function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const [isClient, setIsClient] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // ── IntersectionObserver to trigger count-up & chart reveal ──
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // ── Parse amount for counter roll-up ──
  const parsed = parseAmount(opportunity.amount);
  const animatedAmount = useCountUpFloat(parsed.num, parsed.decimals, isInView, 1600);
  const animatedInterest = useCountUp(opportunity.investorInterest, isInView, 1200);

  // ── 3D tilt effect ──
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const badgeColors = {
    Verified: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    Active: "bg-blue-50 text-blue-700 border-blue-200/60",
    Trending: "bg-amber-50 text-amber-700 border-amber-200/60",
    New: "bg-purple-50 text-purple-700 border-purple-200/60",
  };

  // ── Badge pop-in variants ──
  const badgeVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 500, damping: 25, mass: 0.8 },
    },
  };

  // ── Chart clipPath reveal (0% → 100% width) ──
  const chartRevealVariants = {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    visible: {
      clipPath: "inset(0 0% 0 0)",
      transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as const, delay: 0.3 },
    },
  };

  return (
    <motion.div
      ref={cardRef}
      className="white-premium-card hover:-translate-y-2 hover:shadow-card-strong flex flex-col h-full justify-between overflow-hidden relative group"
      style={{
        perspective: 800,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Top Banner Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-blue to-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Header Fields */}
      <div className="p-6 pb-4">
        <div className="flex justify-between items-center mb-3">
          {/* Category badge with pop-in */}
          <motion.span
            className="text-[10px] uppercase font-bold tracking-wider text-text-muted"
            variants={badgeVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {opportunity.category}
          </motion.span>
          {/* Verification badge with pop-in */}
          <motion.span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeColors[opportunity.verificationStatus]}`}
            variants={badgeVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {opportunity.verificationStatus}
          </motion.span>
        </div>

        <h4 className="text-lg md:text-xl font-bold text-text-main group-hover:text-primary-blue transition-colors duration-200 line-clamp-1 mb-2">
          {opportunity.title}
        </h4>

        {/* Location & Industry */}
        <div className="flex items-center gap-4 text-xs text-text-muted mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{opportunity.location}</span>
          </div>
          <span className="w-1 h-1 rounded-full bg-border-default" />
          <span>{opportunity.industry}</span>
        </div>

        {/* Description */}
        <p className="text-text-secondary text-xs line-clamp-2 mb-4 h-8 leading-relaxed">
          {opportunity.description}
        </p>

        {/* Amount — counter roll-up */}
        <div className="bg-bg-secondary/40 border border-border-blue/20 rounded-xl p-3.5 mb-4">
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">Amount / Value</div>
          <div className="text-xl md:text-2xl font-bold text-primary-blue mt-0.5">
            {isInView
              ? `${parsed.prefix}${animatedAmount}${parsed.suffix}`
              : opportunity.amount}
          </div>
        </div>
      </div>

      {/* Chart & Engagement Footer */}
      <div className="border-t border-border-default/60 bg-bg-main/30 p-6 pt-4 flex flex-col gap-4">
        {/* Sparkline Chart — draw-on reveal */}
        <motion.div
          className="h-12 w-full opacity-80 group-hover:opacity-100 transition-opacity duration-300"
          variants={chartRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {isClient ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={opportunity.chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id={`grad-${opportunity.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1D4ED8" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#1D4ED8" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#1D4ED8"
                  strokeWidth={1.8}
                  fillOpacity={1}
                  fill={`url(#grad-${opportunity.id})`}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full bg-slate-50 rounded" />
          )}
        </motion.div>

        {/* Action / Interest — counter roll-up for investor count */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1 text-xs text-text-secondary font-medium">
            <Eye className="w-4 h-4 text-primary-blue" />
            <span>{isInView ? animatedInterest : 0} Investor requests</span>
          </div>
          <motion.a
            href={`#deal-${opportunity.id}`}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-bg-secondary text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.15, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
