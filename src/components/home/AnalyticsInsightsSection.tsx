"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, BarChart3, TrendingUp, Users, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

// ─── Animated Counter Hook ─────────────────────────────────────────────
// Uses requestAnimationFrame for smooth 0 → target roll‑up, triggered by `isInView`.
function useCountUp(
  target: number,
  isInView: boolean,
  duration = 1800,
  decimals = 0
): string {
  const [display, setDisplay] = useState("0");
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isInView) return;

    let start: number | null = null;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setDisplay(
        decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString()
      );
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView, target, duration, decimals]);

  return display;
}

// ─── Animation Variants ────────────────────────────────────────────────

const cardBlurVariants = {
  hidden: { opacity: 0, scale: 0.95, filter: "blur(6px)" },
  visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
};

const metricsContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const metricsRowVariants = {
  hidden: { opacity: 0, x: -16, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const checklistContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const checklistItemVariants = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

// ─── Animated Progress Bar ─────────────────────────────────────────────

function AnimatedProgressBar({ targetPct }: { targetPct: string }) {
  const numericPct = parseFloat(targetPct);

  return (
    <div className="w-24 bg-bg-secondary h-1.5 rounded-full overflow-hidden shrink-0">
      <motion.div
        className="bg-primary-blue h-full rounded-full"
        initial={{ width: "0%" }}
        whileInView={{ width: `${numericPct}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 }}
      />
    </div>
  );
}

// ─── Main Section ──────────────────────────────────────────────────────

export default function AnalyticsInsightsSection() {
  // ── SVG ring animation via IntersectionObserver ──
  const ringRef = useRef<HTMLDivElement>(null);
  const [ringInView, setRingInView] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const el = ringRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRingInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (ringInView) {
      // Small delay so the card fades in first, then the ring sweeps
      const timer = setTimeout(() => setPercent(85), 300);
      return () => clearTimeout(timer);
    }
  }, [ringInView]);

  // ── Counter roll-ups ──
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  const dealFlowRef = useRef<HTMLDivElement>(null);
  const dealFlowInView = useInView(dealFlowRef, { once: true, amount: 0.5 });

  const daysCount = useCountUp(4.8, dealFlowInView, 1600, 1);
  const viewsCount = useCountUp(1240, statsInView, 1800, 0);
  const inquiriesCount = useCountUp(89, statsInView, 1400, 0);
  const valueCount = useCountUp(18.5, statsInView, 2000, 1);

  // ── Animated NDA % display ──
  const ndaDisplay = useCountUp(85, ringInView, 1500, 0);

  const CIRCUMFERENCE = 2 * Math.PI * 28;

  const performanceMetrics = [
    { label: "Profile views by institutional buyers", count: `${viewsCount} views`, pct: "75%" },
    { label: "Deal inquiries processed", count: `${inquiriesCount} inquiries`, pct: "45%" },
    { label: "Acquisitions completed", count: `$${valueCount}M value`, pct: "60%" },
  ];

  const featureItems = [
    {
      title: "Deal tracking",
      desc: "Monitor LOI & purchase steps",
    },
    {
      title: "Audited records",
      desc: "Logs of all file downloads",
    },
  ];

  return (
    <section className="section-spacing bg-bg-secondary/10 relative overflow-hidden">
      {/* Background spotlights & mesh */}
      <div className="absolute inset-0 animated-grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-blue/5 blur-[120px] pointer-events-none gpu-accelerated-glow" />
      
      <div className="premium-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Visual representation of Analytics */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Metric Widget 1 */}
            <motion.div
              ref={dealFlowRef}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardBlurVariants}
              transition={{ duration: 0.6 }}
              className="white-premium-card p-6 flex flex-col justify-between h-40"
            >
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary-blue flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  +14% vs last mo
                </span>
              </div>
              <div>
                <span className="text-text-muted text-[10px] font-bold uppercase tracking-wide">Deal Flow Velocity</span>
                <h4 className="text-2xl font-bold text-text-main mt-1">{daysCount} Days</h4>
              </div>
            </motion.div>

            {/* Metric Widget 2 (Progress Ring) */}
            <motion.div
              ref={ringRef}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardBlurVariants}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="white-premium-card p-6 flex items-center justify-between h-40"
            >
              <div>
                <span className="text-text-muted text-[10px] font-bold uppercase tracking-wide">NDA Completion Rate</span>
                <h4 className="text-2xl font-bold text-text-main mt-1">{ndaDisplay}%</h4>
                <span className="text-[9px] text-text-secondary mt-1 block">Tier 1 matches</span>
              </div>
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="28" fill="transparent" stroke="var(--color-border)" strokeWidth="4" />
                  <motion.circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="transparent"
                    stroke="var(--color-primary)"
                    strokeWidth="4"
                    strokeDasharray={CIRCUMFERENCE}
                    initial={{ strokeDashoffset: CIRCUMFERENCE }}
                    animate={
                      ringInView
                        ? { strokeDashoffset: CIRCUMFERENCE * (1 - percent / 100) }
                        : { strokeDashoffset: CIRCUMFERENCE }
                    }
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </svg>
                <span className="absolute text-[10px] font-bold text-text-main">{ndaDisplay}%</span>
              </div>
            </motion.div>

            {/* Large Activity widget */}
            <motion.div
              ref={statsRef}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 25, filter: "blur(6px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.7, delay: 0.3 },
                },
              }}
              className="white-premium-card p-6 sm:col-span-2 flex flex-col gap-4"
            >
              <div className="flex justify-between items-center">
                <h5 className="font-bold text-sm text-text-main flex items-center gap-1.5">
                  <BarChart3 className="w-4.5 h-4.5 text-primary-blue" />
                  Performance Metrics
                </h5>
                {/* Pulsing Live Data badge */}
                <span className="text-[10px] text-primary-blue font-bold flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  Live Data
                </span>
              </div>

              {/* Staggered metric rows */}
              <motion.div
                className="flex flex-col gap-3"
                variants={metricsContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {performanceMetrics.map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={metricsRowVariants}
                    className="flex items-center justify-between text-xs border-b border-border-default/50 pb-2 last:border-0 last:pb-0"
                  >
                    <div className="flex flex-col">
                      <span className="text-text-secondary font-medium">{item.label}</span>
                      <span className="text-[10px] text-text-muted mt-0.5">{item.count}</span>
                    </div>
                    <AnimatedProgressBar targetPct={item.pct} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Copywriting / details */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <SectionHeading
              align="left"
              badge="Market Insights"
              title="Real-Time Analytics, Full Operational Clarity"
              subtitle="Monitor deal speed, evaluate investor interactions, and manage all NDAs through structured indicators."
              className="mb-8 md:mb-8"
            />
            <motion.p
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-text-secondary text-sm md:text-base leading-relaxed mb-6"
            >
              WikiCapital is more than a bulletin board. It is a live operations hub that tracks due diligence speeds and provides actionable match scores based on platform engagement.
            </motion.p>

            {/* Staggered checklist items */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              variants={checklistContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {featureItems.map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={checklistItemVariants}
                  className="flex gap-2 items-start"
                >
                  <motion.div
                    className="p-1 rounded bg-blue-50 text-primary-blue shrink-0"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 15,
                      delay: 0.15 + idx * 0.12,
                    }}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </motion.div>
                  <div>
                    <span className="font-bold text-xs text-text-main block">{feature.title}</span>
                    <span className="text-[10px] text-text-muted mt-0.5 block">{feature.desc}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
