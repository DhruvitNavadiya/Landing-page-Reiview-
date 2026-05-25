"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  User,
  Briefcase,
  MessageSquare,
  Plus,
  Activity,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Lock,
  FileText,
  Zap,
  Send,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOW_IT_WORKS_STEPS } from "@/lib/constants";

// Stagger children animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -12,
    filter: "blur(4px)",
    transition: { duration: 0.25 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 20, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: -20,
    filter: "blur(6px)",
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] as const },
  },
};

// Typing animation hook
function useTypingText(text: string, isActive: boolean, speed = 35) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setDisplayed("");
      setDone(false);
      return;
    }
    setDisplayed("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [isActive, text, speed]);

  return { displayed, done };
}

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Intersection Observer to detect scroll position per step (for desktop)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: 0.1,
    };

    const observers = HOW_IT_WORKS_STEPS.map((_, index) => {
      const el = document.getElementById(`step-trigger-${index}`);
      if (!el) return null;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveStep(index);
          }
        });
      }, observerOptions);

      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  // Render mockups based on active step type
  const renderMockup = (type: string) => {
    switch (type) {
      case "profile":
        return <ProfileMockup />;
      case "deals":
        return <DealsMockup />;
      case "match":
        return <MatchMockup />;
      case "chat":
        return <ChatMockup />;
      case "pipeline":
        return <PipelineMockup />;
      default:
        return null;
    }
  };

  const progressHeight = HOW_IT_WORKS_STEPS.length > 1
    ? (activeStep / (HOW_IT_WORKS_STEPS.length - 1)) * 100
    : 0;

  return (
    <section id="how-it-works" ref={sectionRef} className="section-spacing bg-bg-secondary/20 relative">
      {/* Ambient background glow container */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-primary-blue/[0.03] blur-[120px] gpu-accelerated-glow" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-accent-cyan/[0.03] blur-[120px] gpu-accelerated-glow" />
      </div>

      <div className="premium-container">
        <SectionHeading
          badge="Platform Flow"
          title="How WikiCapital Works"
          subtitle="A premium, structured pipeline connecting capital allocations directly to vetted business assets."
        />

        {/* Desktop Pinned Scroll Storytelling Layout */}
        <div className="hidden lg:grid grid-cols-12 gap-12 mt-16 relative">
          {/* Left Column: Story Steps */}
          <div className="col-span-5 flex flex-col relative">
            {/* Scroll-filling progress bar */}
            <div className="absolute left-6 top-6 bottom-6 w-[2px] bg-border-default z-0">
              <motion.div
                className="w-full bg-gradient-to-b from-primary-blue to-accent-cyan origin-top rounded-full"
                animate={{ height: `${progressHeight}%` }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;
              return (
                <div
                  key={step.step}
                  id={`step-trigger-${idx}`}
                  className="min-h-[70vh] pl-16 flex flex-col justify-center relative z-10 py-10"
                >
                  {/* Step Bubble */}
                  <motion.div
                    animate={{
                      scale: isActive ? 1.15 : 1,
                      backgroundColor: isActive
                        ? "var(--color-primary)"
                        : isPast
                        ? "var(--color-primary)"
                        : "#ffffff",
                      color: isActive || isPast ? "#ffffff" : "var(--color-text-muted)",
                      borderColor: isActive
                        ? "var(--color-primary)"
                        : isPast
                        ? "var(--color-primary)"
                        : "var(--color-border-default)",
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-2 w-9 h-9 rounded-full flex items-center justify-center font-space font-semibold text-sm border-2"
                  >
                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      step.step
                    )}
                    {/* Active glow ring */}
                    {isActive && (
                      <motion.span
                        className="absolute inset-0 rounded-full border-2 border-primary-blue"
                        initial={{ scale: 1, opacity: 0.6 }}
                        animate={{ scale: 1.6, opacity: 0 }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </motion.div>

                  <motion.h3
                    animate={{
                      color: isActive ? "var(--color-primary)" : "var(--color-text-main)",
                      x: isActive ? 4 : 0,
                    }}
                    transition={{ duration: 0.35 }}
                    className="text-2xl font-bold tracking-tight"
                  >
                    {step.title}
                  </motion.h3>

                  <motion.p
                    animate={{ opacity: isActive ? 1 : 0.6 }}
                    transition={{ duration: 0.35 }}
                    className="mt-3 text-text-secondary text-sm md:text-base leading-relaxed max-w-md"
                  >
                    {step.desc}
                  </motion.p>

                  {/* Step badge */}
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, delay: 0.15 }}
                      className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold text-primary-blue bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full w-fit"
                    >
                      <Sparkles className="w-3 h-3" />
                      Step {step.step} Active
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Mockup Preview */}
          <div className="col-span-7 sticky top-[180px] self-start h-[480px] w-full flex items-center justify-center rounded-3xl z-20 relative">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-blue/[0.04] via-transparent to-accent-cyan/[0.04] pointer-events-none" />

            {/* Inner card area */}
            <div className="relative w-full h-full bg-bg-main border border-border-default rounded-3xl shadow-card overflow-hidden flex items-center justify-center p-8">
              {/* Animated grid */}
              <div className="absolute inset-0 animated-grid-bg opacity-20 pointer-events-none" />

              {/* Floating decorative dots */}
              <motion.div
                animate={{ y: [-8, 8, -8], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-6 right-8 w-2 h-2 rounded-full bg-primary-blue"
              />
              <motion.div
                animate={{ y: [6, -6, 6], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-10 w-1.5 h-1.5 rounded-full bg-accent-cyan"
              />

              {/* Step label badge */}
              <div className="absolute top-5 left-6 flex items-center gap-2 z-30">
                <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest font-mono">
                  Step {HOW_IT_WORKS_STEPS[activeStep].step}
                </span>
                <motion.span
                  key={`dot-${activeStep}`}
                  className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                    activeStep === 0 ? "bg-amber-500" :
                    activeStep === 1 ? "bg-cyan-500" :
                    activeStep === 2 ? "bg-emerald-500" :
                    "bg-indigo-500"
                  }`}
                />
                <span className="text-[9px] font-bold uppercase font-mono tracking-wider flex items-center gap-1.5">
                  <span className="text-text-muted/40">•</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`status-text-${activeStep}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className={
                        activeStep === 0 ? "text-amber-600" :
                        activeStep === 1 ? "text-cyan-600" :
                        activeStep === 2 ? "text-emerald-600" :
                        "text-indigo-600"
                      }
                    >
                      {activeStep === 0 && "Listing Creation"}
                      {activeStep === 1 && "AI Match Scanning"}
                      {activeStep === 2 && "Secured Chat Room"}
                      {activeStep === 3 && "Acquisition Pipeline"}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>

              <AnimatePresence mode="wait">
                {renderMockup(HOW_IT_WORKS_STEPS[activeStep].mockupType)}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile Layout: Stacked Steps and Mockups */}
        <div className="lg:hidden flex flex-col gap-10 mt-12">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-border-default rounded-2xl p-6 flex flex-col gap-6 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-primary-blue text-white font-space font-bold flex items-center justify-center text-sm shadow-md shadow-primary-blue/20">
                  {step.step}
                </span>
                <h3 className="text-xl font-bold text-text-main">{step.title}</h3>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">{step.desc}</p>

              <div className="bg-bg-secondary/40 border border-border-default/50 rounded-2xl p-6 flex justify-center items-center relative overflow-hidden">
                <div className="absolute inset-0 animated-grid-bg opacity-15 pointer-events-none" />
                {renderMockup(step.mockupType)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Individual Mockup Components ─────────────────────────────────

function ProfileMockup() {
  return (
    <motion.div
      key="profile"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-sm"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-3xl p-6 shadow-xl border border-border-default flex flex-col gap-5 relative overflow-hidden"
      >
        {/* Top accent gradient */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-blue via-accent-cyan to-accent-indigo" />

        <motion.div variants={itemVariants} className="flex items-center gap-4 border-b border-border-default/50 pb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-blue to-accent-indigo flex items-center justify-center text-white font-bold text-lg shadow-md shadow-primary-blue/20">
            U
          </div>
          <div>
            <h4 className="font-bold text-text-main">Accredited Investor</h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <p className="text-xs text-text-muted">Profile Complete • Verified</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col gap-3">
          <div className="flex justify-between text-xs">
            <span className="text-text-secondary font-medium">Verification Rank</span>
            <span className="text-emerald-600 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Tier 1 Elite
            </span>
          </div>
          <div className="w-full bg-bg-secondary h-2 rounded-full overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-primary-blue to-accent-cyan h-full rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            />
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-[10px] text-emerald-700 font-semibold"
        >
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>KYC / AML Screening Approved</span>
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, type: "spring", stiffness: 300 }}
            className="ml-auto"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          </motion.span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function DealsMockup() {
  return (
    <motion.div
      key="deals"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-sm"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-3xl p-6 shadow-xl border border-border-default flex flex-col gap-4 relative overflow-hidden"
      >
        {/* Top accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-blue to-accent-indigo" />

        <motion.div variants={itemVariants} className="flex justify-between items-center">
          <span className="text-xs font-bold text-primary-blue flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            Create Listing
          </span>
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-[10px] text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 flex items-center gap-1"
          >
            <span className="w-1 h-1 rounded-full bg-emerald-500" />
            Draft Saved
          </motion.span>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col gap-1">
          <label className="text-[9px] font-bold text-text-secondary uppercase tracking-wider">Opportunity Title</label>
          <div className="border border-border-default rounded-xl p-2.5 text-xs font-semibold text-text-main bg-bg-main/50 relative overflow-hidden">
            SaaS Analytics Platform Acquisition
            <motion.div
              className="absolute bottom-0 left-0 h-[2px] bg-primary-blue"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-[9px] font-bold text-text-secondary uppercase tracking-wider">Asking Price</label>
            <div className="border border-border-default rounded-xl p-2.5 text-xs font-semibold text-primary-blue bg-bg-main/50">
              $2,850,000
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[9px] font-bold text-text-secondary uppercase tracking-wider">EBITDA</label>
            <div className="border border-border-default rounded-xl p-2.5 text-xs font-semibold text-emerald-600 bg-bg-main/50 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              $650K/yr
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 bg-gradient-to-r from-primary-blue to-accent-indigo text-white font-semibold rounded-xl text-xs text-center mt-1 flex items-center justify-center gap-2 shadow-lg shadow-primary-blue/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Publish to Marketplace
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function MatchMockup() {
  return (
    <motion.div
      key="match"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-sm"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-3xl p-6 shadow-xl border border-border-default flex flex-col gap-5 items-center justify-center text-center relative overflow-hidden"
      >
        {/* Top accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-500" />

        <motion.div variants={itemVariants} className="relative w-20 h-20 flex items-center justify-center">
          {/* Outer ring pulse */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-emerald-400"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [0.8, 1.4, 0.8], opacity: [0, 0.4, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Inner ring pulse */}
          <motion.div
            className="absolute inset-0 rounded-full border border-teal-300"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: [0.9, 1.25, 0.9], opacity: [0, 0.3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          />
          <motion.div
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/25 z-10 text-white font-bold text-lg"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          >
            96%
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h4 className="font-bold text-sm text-text-main">Investor Match Secured</h4>
          <p className="text-[10px] text-text-muted mt-1 flex items-center gap-1 justify-center">
            <Zap className="w-3 h-3 text-emerald-500" />
            Matching parameters align successfully
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="w-full border-t border-border-default/50 pt-4 flex justify-around items-center text-[10px]">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <span className="block font-bold text-text-main">SaaS Sector</span>
            <span className="text-[9px] text-text-muted">Target Area</span>
          </motion.div>
          <div className="w-px h-6 bg-border-default" />
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <span className="block font-bold text-text-main">$2M - $5M</span>
            <span className="text-[9px] text-text-muted">Ticket Fit</span>
          </motion.div>
        </motion.div>

        {/* Connecting beam */}
        <motion.div
          variants={itemVariants}
          className="w-full flex items-center justify-center gap-3 pt-1"
        >
          <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-[10px] font-bold text-primary-blue">
            SC
          </div>
          <motion.div
            className="h-[2px] bg-gradient-to-r from-blue-400 via-emerald-400 to-indigo-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center text-[10px] font-bold text-accent-indigo">
            AP
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function ChatMockup() {
  const msg1 = "Hi! We reviewed your revenue metrics. Can we initiate a secure deal room?";
  const msg2 = "Yes, absolutely. NDA signed. Document room link is ready.";

  const typing1 = useTypingText(msg1, true, 25);
  const typing2 = useTypingText(msg2, typing1.done, 20);

  return (
    <motion.div
      key="chat"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-sm"
    >
      <div className="bg-white rounded-3xl p-5 shadow-xl border border-border-default flex flex-col h-[260px] justify-between relative overflow-hidden">
        {/* Top accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-blue to-accent-cyan" />

        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex justify-between items-center border-b border-border-default/50 pb-2.5"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-primary-blue text-[10px] font-bold">
              S
            </div>
            <div>
              <span className="text-xs font-semibold text-text-main block leading-none">Summit Capital</span>
              <span className="text-[9px] text-emerald-600 font-medium flex items-center gap-1 mt-0.5">
                <span className="w-1 h-1 rounded-full bg-emerald-500" />
                Online
              </span>
            </div>
          </div>
          <Lock className="w-3 h-3 text-text-muted" />
        </motion.div>

        <div className="flex flex-col gap-2.5 overflow-y-auto py-3 pr-1 flex-1">
          {/* Message 1 — Incoming */}
          {typing1.displayed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-bg-secondary text-text-secondary text-[10px] p-2.5 rounded-2xl rounded-tl-sm max-w-[85%] self-start leading-relaxed"
            >
              {typing1.displayed}
              {!typing1.done && (
                <span className="inline-block w-0.5 h-3 bg-text-secondary ml-0.5 animate-pulse" />
              )}
            </motion.div>
          )}

          {/* Message 2 — Outgoing */}
          {typing2.displayed && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-gradient-to-r from-primary-blue to-accent-indigo text-white text-[10px] p-2.5 rounded-2xl rounded-tr-sm max-w-[85%] self-end leading-relaxed"
            >
              {typing2.displayed}
              {!typing2.done && (
                <span className="inline-block w-0.5 h-3 bg-white/60 ml-0.5 animate-pulse" />
              )}
            </motion.div>
          )}

          {/* Typing indicator */}
          {typing1.done && !typing2.displayed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-1 self-end p-2"
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-slate-300"
                  animate={{ y: [-2, 2, -2] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="border-t border-border-default/50 pt-2.5 flex items-center gap-2"
        >
          <div className="flex-1 bg-bg-secondary rounded-full px-3 py-1.5 text-[9px] text-text-muted flex items-center gap-1.5">
            <MessageSquare className="w-3 h-3 text-primary-blue" />
            <span>Type a message...</span>
          </div>
          <div className="w-6 h-6 rounded-full bg-primary-blue flex items-center justify-center">
            <Send className="w-3 h-3 text-white" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function PipelineMockup() {
  const stages = [
    { stage: "Due Diligence", progress: 100, color: "from-emerald-500 to-teal-400" },
    { stage: "Letter of Intent", progress: 100, color: "from-primary-blue to-accent-indigo" },
    { stage: "Purchase Agreement", progress: 20, color: "from-amber-400 to-orange-400" },
  ];

  return (
    <motion.div
      key="pipeline"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-sm"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-3xl p-5 shadow-xl border border-border-default flex flex-col gap-4 relative overflow-hidden"
      >
        {/* Top accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-primary-blue to-amber-400" />

        <motion.div variants={itemVariants} className="flex justify-between items-center">
          <span className="text-xs font-bold text-text-main flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-primary-blue" />
            Acquisition Status
          </span>
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 flex items-center gap-1"
          >
            <CheckCircle2 className="w-3 h-3" />
            LOI Signed
          </motion.span>
        </motion.div>

        <div className="flex flex-col gap-4">
          {stages.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="flex flex-col gap-2"
            >
              <div className="flex justify-between text-[10px]">
                <span className="text-text-secondary font-medium flex items-center gap-1.5">
                  {item.progress === 100 ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  ) : (
                    <motion.span
                      className="w-3 h-3 rounded-full border-2 border-amber-400 border-t-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                  {item.stage}
                </span>
                <span className={`font-bold ${item.progress === 100 ? "text-emerald-600" : "text-amber-600"}`}>
                  {item.progress}%
                </span>
              </div>
              <div className="w-full bg-bg-secondary h-2 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                  initial={{ width: "0%" }}
                  animate={{ width: `${item.progress}%` }}
                  transition={{ duration: 1, delay: 0.2 + idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action footer */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-between pt-2 border-t border-border-default/50"
        >
          <span className="text-[9px] text-text-muted font-medium">Next: Final Review & Signing</span>
          <ArrowRight className="w-3.5 h-3.5 text-primary-blue" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
