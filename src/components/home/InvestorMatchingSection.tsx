"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  Landmark, 
  Check, 
  Sparkles, 
  Zap, 
  Lock, 
  CheckCircle2, 
  ArrowRight
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TOTAL_DURATION = 8.0; // seconds per loop cycle

// --- Easing helper: smooth step for fade in/out ---
function smoothFade(t: number, fadeIn: number, fadeOut: number, duration: number): number {
  if (t < fadeIn) return t / fadeIn;
  if (t > fadeOut) return Math.max(0, 1 - (t - fadeOut) / (duration - fadeOut));
  return 1;
}

// --- Lerp with clamp ---
function lerpClamp(t: number, start: number, end: number, valStart: number, valEnd: number): number {
  if (t <= start) return valStart;
  if (t >= end) return valEnd;
  const pct = (t - start) / (end - start);
  return valStart + pct * (valEnd - valStart);
}

export default function InvestorMatchingSection() {
  const [isClient, setIsClient] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const phoneRef = useRef<HTMLDivElement>(null);

  // Single source of truth clock driving the mockup timeline loop
  const [t, setT] = useState(0);
  const rafRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // requestAnimationFrame timeline loop
  useEffect(() => {
    let running = true;
    
    const tick = (now: number) => {
      if (!running) return;
      if (lastFrameRef.current === 0) lastFrameRef.current = now;
      
      let delta = (now - lastFrameRef.current) / 1000; // seconds
      if (delta > 0.3) {
        // Prevent tab backgrounding visual jumps
        delta = 0;
      }
      lastFrameRef.current = now;
      
      setT(prev => {
        const next = prev + delta;
        return next >= TOTAL_DURATION ? next % TOTAL_DURATION : next;
      });
      
      rafRef.current = requestAnimationFrame(tick);
    };
    
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!phoneRef.current) return;
    const rect = phoneRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // --- Derived Mockup States ---
  const globalOpacity = smoothFade(t, 0.4, 7.6, TOTAL_DURATION);

  // Phase 1 (Swiping): visible 0s to 2.5s. Fades out 2.2s to 2.5s
  const phase1Opacity = t < 2.2 ? 1 : t <= 2.5 ? lerpClamp(t, 2.2, 2.5, 1, 0) : 0;
  const cardX = lerpClamp(t, 1.0, 1.8, 0, 220);
  const cardY = lerpClamp(t, 1.0, 1.8, 0, -15);
  const cardRotate = lerpClamp(t, 1.0, 1.8, 0, 20);
  const cardOpacity = lerpClamp(t, 1.0, 1.8, 1, 0);

  // Stamp Overlay Opacity
  let stampOpacity = 0;
  if (t >= 1.0 && t < 1.2) stampOpacity = lerpClamp(t, 1.0, 1.2, 0, 1);
  else if (t >= 1.2 && t < 1.6) stampOpacity = 1;
  else if (t >= 1.6 && t < 1.8) stampOpacity = lerpClamp(t, 1.6, 1.8, 1, 0);

  // Under Card scale-up/fade-in
  const underCardScale = lerpClamp(t, 1.0, 1.8, 0.93, 1.0);
  const underCardOpacity = lerpClamp(t, 1.0, 1.8, 0.5, 1.0);
  const underCardY = lerpClamp(t, 1.0, 1.8, 12, 0);

  // Finger Swipe Gesture Dot
  const fingerX = lerpClamp(t, 1.1, 1.8, 0, 120);
  const fingerY = lerpClamp(t, 1.1, 1.8, 80, 50);
  const fingerScale = t <= 1.1 ? lerpClamp(t, 0.9, 1.1, 1.2, 0.9) : 0.9;
  let fingerOpacity = 0;
  if (t >= 0.9 && t < 1.1) fingerOpacity = lerpClamp(t, 0.9, 1.1, 0, 1);
  else if (t >= 1.1 && t < 1.6) fingerOpacity = 1;
  else if (t >= 1.6 && t < 1.8) fingerOpacity = lerpClamp(t, 1.6, 1.8, 1, 0);

  // Phase 2 (Radar Scan): visible 2.3s to 4.5s
  let phase2Opacity = 0;
  if (t >= 2.3 && t < 2.6) phase2Opacity = lerpClamp(t, 2.3, 2.6, 0, 1);
  else if (t >= 2.6 && t < 4.2) phase2Opacity = 1;
  else if (t >= 4.2 && t < 4.5) phase2Opacity = lerpClamp(t, 4.2, 4.5, 1, 0);

  // Ticket matching progress bar
  const matchProgressPct = lerpClamp(t, 2.6, 4.2, 0, 100);

  // Phase 3 (Match Secured): visible 4.3s to 8.0s. Fades out 7.6s to 8.0s
  let phase3Opacity = 0;
  if (t >= 4.3 && t < 4.6) phase3Opacity = lerpClamp(t, 4.3, 4.6, 0, 1);
  else if (t >= 4.6 && t < 7.6) phase3Opacity = 1;
  else if (t >= 7.6 && t < 8.0) phase3Opacity = lerpClamp(t, 7.6, 8.0, 1, 0);

  return (
    <section id="investors" className="section-spacing bg-bg-secondary/15 relative overflow-hidden">
      {/* Background spotlights & mesh */}
      <div className="absolute inset-0 animated-grid-bg opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-primary-blue/5 blur-[120px] pointer-events-none gpu-accelerated-glow" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-accent-cyan/5 blur-[120px] pointer-events-none gpu-accelerated-glow" />

      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Side: Copywriting */}
        <div className="lg:col-span-6 flex flex-col justify-center lg:pr-6">
          <SectionHeading
            align="left"
            badge="Matching Engine"
            title="Smarter Connections Between Capital & Opportunity"
            subtitle="WikiCapital helps businesses and investors connect through structured profiles, curated opportunities, and secure communication."
            className="mb-8 md:mb-8"
          />

          <ul className="flex flex-col gap-4 text-sm md:text-base text-text-secondary">
            {[
              "Structured profiles verify funding parameters instantly.",
              "Algorithmic indexing matches industry experience and ticket sizing.",
              "Encrypted workspaces preserve privacy until matches are approved.",
            ].map((text, idx) => (
              <li key={idx} className="flex gap-3 items-start">
                <div className="p-1 rounded-full bg-primary-blue/10 text-primary-blue mt-0.5 shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: Animated Smartphone Mockup */}
        <div className="lg:col-span-6 flex justify-center items-center relative min-h-[640px]">
          
          {/* Decorative backdrop mesh glow */}
          <div className="absolute w-[350px] h-[350px] bg-accent-cyan/10 rounded-full blur-[80px] pointer-events-none" />

          {/* Premium Smartphone Mockup Frame */}
          <div 
            ref={phoneRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="w-[290px] h-[580px] mx-auto bg-slate-900 border-[10px] border-slate-950 rounded-[44px] shadow-2xl relative flex flex-col justify-between overflow-hidden z-10 select-none transition-all duration-300"
          >
            {/* Spotlight Glow inside the Phone Mockup */}
            {isClient && (
              <div 
                className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0"
                style={{
                  opacity: isHovered ? 1 : 0,
                  background: `radial-gradient(220px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.12), transparent 85%)`,
                }}
              />
            )}

            {/* Dynamic Island */}
            <div className="w-28 h-5 bg-slate-950 rounded-full absolute top-2.5 left-1/2 -translate-x-1/2 z-40 flex items-center justify-between px-3.5 text-[8px] text-white/80 font-mono">
              <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              <span>WikiMatch v1.2</span>
            </div>

            {/* Mockup Status Bar */}
            <div className="h-9 flex items-center justify-between px-6 text-[8px] font-bold text-slate-400 z-30 pt-1.5 font-mono">
              <span>9:41</span>
              <div className="flex items-center gap-1.5">
                <span>5G</span>
                <svg className="w-2.5 h-2.5 fill-current text-slate-500" viewBox="0 0 24 24">
                  <path d="M12 21l-12-12c6.627-6.627 17.373-6.627 24 0l-12 12z" />
                </svg>
                <div className="w-3.5 h-2 border border-slate-700 rounded-xs flex items-center p-0.5">
                  <div className="h-full w-2 bg-emerald-500 rounded-3xs" />
                </div>
              </div>
            </div>

            {/* Smartphone screen contents container */}
            <div className="flex-grow relative bg-slate-50 overflow-hidden z-10">
              
              {/* App Header (Fixed absolute layout at top) */}
              <div className="flex justify-between items-center px-4 pb-2 border-b border-slate-200 absolute top-0 left-0 right-0 h-10 z-30 bg-slate-50/90 backdrop-blur-xs">
                <span className="text-[10px] font-extrabold tracking-tight text-primary-blue flex items-center gap-1 font-space">
                  <Sparkles className="w-3 h-3 text-accent-gold" />
                  WIKICAPITAL
                </span>
                <span className="text-[7.5px] uppercase font-bold tracking-wider text-text-muted">Mandates</span>
              </div>

              {/* Hardware-Accelerated Screens */}
              {isClient ? (
                <div 
                  className="absolute inset-0 z-10"
                  style={{ opacity: globalOpacity }}
                >
                  
                  {/* PHASE 1: DISCOVERY & SWIPING (0.0s - 2.5s) */}
                  <div
                    className="absolute inset-0 pt-10 pb-9 px-4 flex flex-col justify-center items-center"
                    style={{ 
                      opacity: phase1Opacity,
                      pointerEvents: phase1Opacity > 0 ? "auto" : "none"
                    }}
                  >
                    {/* Swipe Card Container */}
                    <div 
                      className="w-[200px] bg-white border border-slate-200 rounded-2xl p-4 shadow-md absolute z-20"
                      style={{
                        transform: `translate3d(${cardX}px, ${cardY}px, 0) rotate(${cardRotate}deg)`,
                        opacity: cardOpacity
                      }}
                    >
                      {/* Stamp Overlay */}
                      <div 
                        className="border-2 border-emerald-500 text-emerald-500 font-extrabold text-[10px] uppercase px-1.5 py-0.5 rounded tracking-widest absolute top-4 left-4 z-30 rotate-[-12deg]"
                        style={{ opacity: stampOpacity }}
                      >
                        MATCH
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-2 rounded-lg bg-blue-50 text-primary-blue shrink-0">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-extrabold text-xs text-text-main block">EcoGrid</span>
                          <span className="text-[8.5px] text-text-muted leading-none">Clean Tech • Series A</span>
                        </div>
                      </div>

                      <div className="w-full h-24 bg-gradient-to-tr from-emerald-100/40 to-blue-50 border border-slate-100 rounded-xl mb-3 flex items-center justify-center">
                        <Building2 className="w-8 h-8 text-emerald-500/40" />
                      </div>

                      <div className="flex justify-between items-center border-t border-slate-100 pt-2">
                        <span className="text-[10px] font-bold text-primary-blue">$5.5M Target</span>
                        <span className="text-[8px] bg-slate-50 text-slate-600 px-1.5 py-0.5 rounded border border-slate-100">London, UK</span>
                      </div>
                    </div>

                    {/* Stacked Under Card */}
                    <div
                      className="w-[185px] bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm absolute z-10"
                      style={{
                        transform: `scale(${underCardScale}) translate3d(0, ${underCardY}px, 0)`,
                        opacity: underCardOpacity
                      }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-2 rounded-lg bg-blue-50 text-primary-blue shrink-0">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-extrabold text-xs text-text-main block">ApexPay</span>
                          <span className="text-[8.5px] text-text-muted leading-none">Fintech • Series A</span>
                        </div>
                      </div>
                      
                      <div className="w-full h-24 bg-gradient-to-tr from-blue-100/20 to-indigo-50 border border-slate-100 rounded-xl mb-3" />
                      
                      <div className="flex justify-between items-center border-t border-slate-100 pt-2">
                        <span className="text-[10px] font-bold text-primary-blue">$3.0M Target</span>
                        <span className="text-[8px] bg-slate-50 text-slate-600 px-1.5 py-0.5 rounded border border-slate-100">New York, US</span>
                      </div>
                    </div>

                    {/* Finger Swipe Gesture Dot */}
                    <div 
                      className="absolute w-5 h-5 bg-white/40 border border-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)] z-30 flex items-center justify-center pointer-events-none"
                      style={{
                        transform: `translate3d(${fingerX}px, ${fingerY}px, 0) scale(${fingerScale})`,
                        opacity: fingerOpacity
                      }}
                    >
                      <div className="w-2.5 h-2.5 bg-white rounded-full" />
                    </div>
                  </div>

                  {/* PHASE 2: AI SONAR RADAR SCAN (2.5s - 4.5s) */}
                  <div 
                    className="absolute inset-0 pt-10 pb-9 px-4 flex flex-col items-center justify-center z-10"
                    style={{
                      opacity: phase2Opacity,
                      pointerEvents: phase2Opacity > 0 ? "auto" : "none"
                    }}
                  >
                    <span className="bg-blue-50 text-primary-blue text-[7px] font-bold px-2 py-0.5 rounded-full border border-blue-100 mb-3 flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-accent-gold animate-spin" />
                      AI Mandate Matching
                    </span>

                    {/* Sonar Radar sweep visual */}
                    <div className="w-28 h-28 rounded-full border border-primary-blue/15 flex items-center justify-center relative mb-4">
                      {/* Concentric ripples */}
                      <motion.span 
                        animate={{ scale: [1, 2.3], opacity: [0.6, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full border border-primary-blue/20"
                      />
                      <motion.span 
                        animate={{ scale: [1, 2.3], opacity: [0.6, 0] }}
                        transition={{ duration: 1.5, delay: 0.75, repeat: Infinity, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full border border-accent-cyan/20"
                      />

                      {/* Central radar scan line */}
                      <div className="absolute inset-1 border border-primary-blue/5 rounded-full animate-[spin_3s_linear_infinite]" />

                      {/* Pulse matching Node */}
                      <div className="w-11 h-11 rounded-full bg-primary-blue text-white flex items-center justify-center shadow-lg shadow-primary-blue/20">
                        <Sparkles className="w-4 h-4 animate-pulse" />
                      </div>
                    </div>

                    <span className="text-[9px] font-bold text-text-main">ALIGNING MATCH METRICS</span>
                    <span className="text-[7.5px] text-text-muted mt-0.5">EcoGrid 🔀 Apex Growth Fund</span>
                    
                    {/* Ticket matching progress bar */}
                    <div className="w-full max-w-[160px] bg-slate-200 h-1 rounded-full overflow-hidden mt-3.5">
                      <div 
                        className="bg-primary-blue h-full rounded-full"
                        style={{ width: `${matchProgressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* PHASE 3: MATCH SECURED SCREEN (4.5s - 8.0s) */}
                  <div 
                    className="absolute inset-0 pt-10 pb-9 px-4 flex flex-col items-center justify-center bg-gradient-to-b from-white to-emerald-50/10 rounded-2xl z-10"
                    style={{
                      opacity: phase3Opacity,
                      pointerEvents: phase3Opacity > 0 ? "auto" : "none"
                    }}
                  >
                    {/* Green success ring */}
                    <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-2.5 relative">
                      <motion.span 
                        animate={{ scale: [1, 1.3], opacity: [0.6, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute inset-0 border border-emerald-500 rounded-full"
                      />
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    </div>

                    <h4 className="font-extrabold text-sm text-text-main tracking-tight text-center">98.4% Match Secured</h4>
                    <p className="text-[8px] text-text-muted mt-0.5 leading-none">Deal mandates aligned</p>

                    {/* Connection Graph cards */}
                    <div className="flex items-center justify-center gap-4 my-5 w-full relative">
                      
                      {/* Startup node */}
                      <div className="bg-white border border-slate-150 p-1.5 rounded-xl flex items-center justify-center shadow-xs">
                        <Building2 className="w-4.5 h-4.5 text-primary-blue" />
                      </div>

                      {/* Pulsing connection line */}
                      <div className="flex-grow max-w-[40px] h-0.5 bg-slate-150 relative">
                        <div className="absolute w-2 h-2 rounded-full bg-emerald-500 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                      </div>

                      {/* Investor node */}
                      <div className="bg-white border border-slate-150 p-1.5 rounded-xl flex items-center justify-center shadow-xs">
                        <Landmark className="w-4.5 h-4.5 text-accent-gold" />
                      </div>

                    </div>

                    {/* Info badges */}
                    <div className="w-full max-w-[190px] bg-white border border-slate-150/70 p-2 rounded-xl flex flex-col gap-1 shadow-sm">
                      <div className="flex justify-between items-center text-[7.5px] font-bold text-text-secondary leading-none">
                        <span>EcoGrid Target</span>
                        <span className="text-primary-blue">$5.5M</span>
                      </div>
                      <div className="flex justify-between items-center text-[7.5px] font-bold text-text-secondary leading-none border-t border-slate-50 pt-1">
                        <span>Apex Min Ticket</span>
                        <span className="text-emerald-600">$2.0M</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="w-full max-w-[190px] mt-4">
                      <div className="w-full bg-gradient-to-r from-primary-blue to-accent-indigo text-white font-extrabold text-[9px] py-2 rounded-xl text-center shadow-md flex items-center justify-center gap-1 cursor-pointer">
                        <span>Open Encrypted Room</span>
                        <ArrowRight className="w-2.5 h-2.5" />
                      </div>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="absolute inset-0 bg-slate-50 rounded" />
              )}

              {/* Bottom App Navigation (Fixed absolute layout at bottom) */}
              <div className="h-9 border-t border-slate-200 pt-1.5 flex justify-around text-slate-400 text-[8px] font-extrabold absolute bottom-0 left-0 right-0 bg-white z-30">
                <span className="text-primary-blue flex flex-col items-center gap-0.5 leading-none">
                  <Sparkles className="w-3.5 h-3.5" />
                  Matches
                </span>
                <span className="flex flex-col items-center gap-0.5 leading-none opacity-40">
                  <Building2 className="w-3.5 h-3.5" />
                  Portfolio
                </span>
                <span className="flex flex-col items-center gap-0.5 leading-none opacity-40">
                  <Lock className="w-3.5 h-3.5" />
                  DealRoom
                </span>
              </div>

            </div>

            {/* Home Indicator */}
            <div className="w-28 h-1 bg-slate-900/30 rounded-full absolute bottom-1.5 left-1/2 -translate-x-1/2 z-40" />

          </div>

        </div>

      </div>
    </section>
  );
}
