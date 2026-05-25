"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { 
  ShieldCheck, 
  TrendingUp, 
  Handshake, 
  FileText, 
  ArrowRight, 
  Lock, 
  Unlock, 
  Sparkles,
  Zap
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

// --- Static Data ---
const CHART_DATA = [
  { month: "Jan", interest: 12 },
  { month: "Feb", interest: 19 },
  { month: "Mar", interest: 15 },
  { month: "Apr", interest: 28 },
  { month: "May", interest: 32 },
  { month: "Jun", interest: 45 },
  { month: "Jul", interest: 58 },
];

const FEED_ITEMS = [
  { 
    text: "Summit Capital requested NDAs for ApexPay", 
    time: "10 mins ago", 
    icon: FileText, 
    color: "text-blue-600 bg-blue-50 border border-blue-100", 
    trigger: 3.2 
  },
  { 
    text: "Valuation audit verified by compliance admin", 
    time: "1 hour ago", 
    icon: ShieldCheck, 
    color: "text-emerald-600 bg-emerald-50 border border-emerald-100", 
    trigger: 5.2 
  },
  { 
    text: "New match request for SaaS Analytics", 
    time: "3 hours ago", 
    icon: Handshake, 
    color: "text-indigo-600 bg-indigo-50 border border-indigo-100", 
    trigger: 7.2 
  },
];

const TOTAL_DURATION = 10.0; // seconds per loop cycle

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

export default function DashboardPreview() {
  const [isClient, setIsClient] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const mockupRef = useRef<HTMLDivElement>(null);
  
  // Single source of truth: current time in the animation loop
  const [t, setT] = useState(0);
  const rafRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Single requestAnimationFrame loop — the ONLY clock driving all animations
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

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!mockupRef.current) return;
    const rect = mockupRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  // --- All derived values from the single clock `t` ---

  // Global opacity: fade in 0→0.6s, hold, fade out 9.2→10s  
  const globalOpacity = smoothFade(t, 0.6, 9.2, TOTAL_DURATION);

  // KPI values: roll up from 0→3s
  const currentCapital = lerpClamp(t, 0.2, 3.0, 0, 42.5);
  const activeNDAs = Math.floor(lerpClamp(t, 0.4, 3.2, 0, 12));
  const awaitingResponse = Math.floor(lerpClamp(t, 0.4, 3.2, 0, 6));

  // Chart reveal: sweep from 100% mask to 0% mask during 0.4s→4.2s
  const chartMaskPct = lerpClamp(t, 0.4, 4.2, 100, 0);

  // Document lock states
  const auditLocked = t < 4.0;
  const capTableLocked = t < 6.2;

  // HUD overlay visibility
  const showHUD = t >= 4.4 && t <= 7.0;

  // Match status
  let matchStatusText = "SCANNING INVESTMENT MANDATES...";
  let matchStatusColor = "text-amber-600 bg-amber-50 border-amber-100";
  if (t >= 4.4 && t < 7.0) {
    matchStatusText = "ALIGNED DETECTED: SUMMIT CAP & APEXPAY";
    matchStatusColor = "text-primary-blue bg-blue-50 border-blue-100";
  } else if (t >= 7.0) {
    matchStatusText = "MATCH SECURED - NDAs ROUTED";
    matchStatusColor = "text-emerald-600 bg-emerald-50 border-emerald-100";
  }

  // Pulse class for match status during detection
  const matchPulse = t >= 4.4 && t < 7.0 ? "animate-pulse" : "";

  return (
    <section className="section-spacing bg-bg-secondary/15 relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary-blue/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] rounded-full bg-accent-cyan/5 blur-[100px] pointer-events-none" />

      <div className="premium-container relative z-10">
        <SectionHeading
          badge="Product Simulation"
          title="Interactive Deal-Flow Walkthrough"
          subtitle="A high-fidelity capture showing live matchmaking intelligence, automated NDA routing, and security clearances."
        />

        {/* Outer Wrapper with floating telemetry badges */}
        <div className="relative max-w-5xl mx-auto group">
          
          {/* Floating Badge 1: Top Left */}
          <motion.div
            animate={{ y: [-6, 6, -6], rotate: [-0.5, 0.5, -0.5] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-8 z-30 hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-accent-gold/25 bg-white/70 backdrop-blur-md shadow-card text-[10px] font-bold text-text-secondary"
          >
            <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
            <Lock className="w-3.5 h-3.5 text-accent-gold" />
            AES-256 Secure Room
          </motion.div>

          {/* Floating Badge 2: Bottom Right */}
          <motion.div
            animate={{ y: [6, -6, 6], rotate: [0.5, -0.5, 0.5] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-8 z-30 hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-accent-cyan/25 bg-white/70 backdrop-blur-md shadow-card text-[10px] font-bold text-text-secondary"
          >
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <Zap className="w-3.5 h-3.5 text-primary-blue" />
            AI Match Accuracy: 98.4%
          </motion.div>

          {/* Dashboard Shell mockup */}
          <motion.div
            ref={mockupRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="border border-border-blue bg-white rounded-[32px] p-4 md:p-8 shadow-card-strong overflow-hidden relative flex flex-col"
          >
            {/* Interactive Mouse-Tracking Spotlight Backdrop */}
            {isClient && (
              <div 
                className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0"
                style={{
                  opacity: isHovered ? 1 : 0,
                  background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.08), transparent 85%)`,
                }}
              />
            )}

            {/* Static Radial Backdrop Spotlight (fallback) */}
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent-cyan/5 blur-[90px] pointer-events-none z-0" />

            {/* Browser-like window header */}
            <div className="flex items-center justify-between pb-6 border-b border-border-default/60 mb-6 z-10">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
                <span className="text-[10px] text-text-muted ml-3 font-mono">app.wikicapital.co/dashboard</span>
              </div>
              
              {/* Telemetry Stream Badge */}
              <div className="flex items-center gap-1.5 bg-slate-950 text-slate-100 px-3 py-1 rounded-full text-[9px] font-bold tracking-wider font-mono shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                LIVE SIMULATION
              </div>
            </div>

            {/* Main Interactive Grid Container — opacity driven by single clock */}
            <div 
              className="relative min-h-[380px] w-full z-10"
              style={{ opacity: globalOpacity }}
            >
              
              {/* Cinematic HUD Match Overlay */}
              <AnimatePresence>
                {showHUD && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center rounded-2xl"
                    style={{ backdropFilter: "blur(8px)", backgroundColor: "rgba(255,255,255,0.75)" }}
                  >
                    <motion.div 
                      initial={{ y: 15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -15, opacity: 0 }}
                      transition={{ duration: 0.3, delay: 0.05 }}
                      className="max-w-md bg-white border border-primary-blue/30 rounded-3xl p-8 shadow-[0_25px_60px_-15px_rgba(29,78,216,0.15)] relative overflow-hidden"
                    >
                      {/* Rotating scan lines */}
                      <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full border border-dashed border-primary-blue/10 animate-[spin_20s_linear_infinite]" />
                      <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full border border-dashed border-primary-blue/10 animate-[spin_30s_linear_infinite]" />
                      
                      <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-3 py-1 rounded-full border border-emerald-100 flex items-center gap-1.5 mx-auto w-fit mb-4">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-spin" />
                        WikiCapital Match Engine
                      </span>

                      <h4 className="font-extrabold text-lg text-text-main tracking-tight">Proprietary Match Detected</h4>
                      <p className="text-xs text-text-muted mt-1.5">Valuation profiles and mandate aligned</p>

                      {/* Matching Node Graph */}
                      <div className="flex items-center justify-center gap-8 my-6 relative">
                        <div className="flex flex-col items-center gap-1.5 z-10">
                          <div className="w-12 h-12 rounded-full bg-blue-50 border-2 border-blue-200 flex items-center justify-center font-bold text-xs text-primary-blue shadow-md animate-pulse">
                            SC
                          </div>
                          <span className="text-[10px] font-extrabold text-text-secondary">Summit Cap</span>
                        </div>

                        <div className="w-20 h-0.5 bg-slate-100 relative flex items-center justify-center">
                          <div className="absolute w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                          <div className="absolute w-full h-[1.5px] bg-gradient-to-r from-blue-500 via-emerald-500 to-indigo-500 animate-pulse" />
                        </div>

                        <div className="flex flex-col items-center gap-1.5 z-10">
                          <div className="w-12 h-12 rounded-full bg-indigo-50 border-2 border-indigo-200 flex items-center justify-center font-bold text-xs text-accent-indigo shadow-md animate-pulse">
                            AP
                          </div>
                          <span className="text-[10px] font-extrabold text-text-secondary">ApexPay</span>
                        </div>
                      </div>

                      {/* Score Badge */}
                      <div className="bg-bg-secondary/50 border border-border-blue/50 p-3 rounded-xl flex items-center justify-between gap-6">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted">Compatibility</span>
                        <span className="text-sm font-extrabold text-primary-blue flex items-center gap-1 font-mono">
                          <Zap className="w-4 h-4 fill-current text-primary-blue animate-bounce" />
                          98.4% Match
                        </span>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dashboard Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Column 1 & 2: Main metrics & Interest graph */}
                <div className="md:col-span-2 flex flex-col gap-6">
                  
                  {/* KPI cards */}
                  <div className="grid grid-cols-2 gap-4">
                    
                    {/* KPI 1: Capital Sized */}
                    <div className="border border-border-default bg-bg-main/20 p-5 rounded-2xl flex flex-col justify-between hover:border-primary-blue/30 transition-colors duration-300">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted">Total Capital Sized</span>
                        <div className="text-xl md:text-2xl font-bold text-primary-blue mt-1 font-mono">
                          ${currentCapital.toFixed(1)}M
                        </div>
                      </div>
                      
                      {/* Allocation Limit progress bar */}
                      <div className="mt-3 flex flex-col gap-1">
                        <div className="flex justify-between text-[8px] font-mono text-text-muted">
                          <span>Allocation Progress</span>
                          <span>{((currentCapital / 50) * 100).toFixed(0)}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-1 overflow-hidden">
                          <div 
                            className="bg-primary-blue h-full rounded-full" 
                            style={{ width: `${(currentCapital / 50) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* KPI 2: NDAs Signed */}
                    <div className="border border-border-default bg-bg-main/20 p-5 rounded-2xl flex flex-col justify-between hover:border-primary-blue/30 transition-colors duration-300">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted">Active NDAs Signed</span>
                        <div className="text-xl md:text-2xl font-bold text-text-main mt-1 font-mono">
                          {activeNDAs} Accounts
                        </div>
                      </div>
                      
                      {/* Active NDA nodes grid */}
                      <div className="mt-3 flex flex-wrap gap-1 max-w-[150px]">
                        {Array.from({ length: 12 }).map((_, i) => {
                          const isActive = activeNDAs > i;
                          return (
                            <span 
                              key={i} 
                              className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                                isActive ? "bg-primary-blue shadow-[0_0_4px_rgba(29,78,216,0.6)] scale-110" : "bg-slate-200"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>

                  </div>

                  {/* Engagement Graph Card */}
                  <div className="border border-border-default p-5 rounded-2xl bg-white flex flex-col gap-4 relative hover:border-primary-blue/20 transition-colors duration-300">
                    <div className="flex justify-between items-start">
                      <div className="min-w-0">
                        <h5 className="font-bold text-sm text-text-main">Investor Matches & Interest</h5>
                        <p className="text-[10px] text-text-muted">Direct match requests over the last 6 months</p>
                      </div>
                      
                      {/* Real-time system log badge */}
                      <span className={`text-[9px] font-bold border rounded px-2 py-0.5 font-mono transition-all duration-300 whitespace-nowrap shrink-0 ${matchStatusColor} ${matchPulse}`}>
                        {matchStatusText}
                      </span>
                    </div>
                    
                    {/* Recharts container with sliding mask overlay reveal */}
                    <div className="h-44 w-full relative overflow-hidden">
                      {isClient ? (
                        <>
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "var(--color-text-muted)" }} axisLine={false} tickLine={false} />
                              <YAxis tick={{ fontSize: 10, fill: "var(--color-text-muted)" }} axisLine={false} tickLine={false} />
                              <Tooltip />
                              <defs>
                                <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#1D4ED8" stopOpacity={0.15} />
                                  <stop offset="95%" stopColor="#1D4ED8" stopOpacity={0.0} />
                                </linearGradient>
                              </defs>
                              <Area 
                                type="monotone" 
                                dataKey="interest" 
                                stroke="#1D4ED8" 
                                strokeWidth={2.5} 
                                fillOpacity={1} 
                                fill="url(#colorInterest)"
                                isAnimationActive={false} 
                              />
                            </AreaChart>
                          </ResponsiveContainer>
 
                          {/* Sliding Reveal Mask — driven by the single clock */}
                          <div 
                            className="absolute top-0 right-0 bottom-0 bg-white z-10 pointer-events-none"
                            style={{ 
                              width: `${chartMaskPct}%`
                            }}
                          />
                        </>
                      ) : (
                        <div className="h-full w-full bg-slate-50 rounded animate-pulse" />
                      )}
                    </div>
                  </div>
                </div>
 
                {/* Column 3: Activity Feed & Document Vault */}
                <div className="flex flex-col gap-6">
                  {/* Activity Feed */}
                  <div className="border border-border-default p-5 rounded-2xl bg-white flex-grow flex flex-col gap-4 min-h-[220px] hover:border-primary-blue/20 transition-colors duration-300">
                    <h5 className="font-bold text-sm text-text-main flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-primary-blue animate-pulse" />
                        Activity Feed
                      </span>
                      <span className="text-[9px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        AUTO-FEED
                      </span>
                    </h5>
                    <div className="h-[150px] relative flex flex-col gap-1.5 overflow-hidden">
                      <AnimatePresence>
                        {t < FEED_ITEMS[0].trigger && (
                          <motion.div 
                            key="empty-state"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex flex-col items-center justify-center text-center overflow-hidden"
                          >
                            <div className="w-8 h-8 rounded-full border border-dashed border-slate-300 flex items-center justify-center animate-spin mb-2">
                              <TrendingUp className="w-4 h-4 text-slate-400" />
                            </div>
                            <p className="text-[10px] text-text-muted">Listening for deal room activities...</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      {FEED_ITEMS.map((item, idx) => {
                        const isVisible = t >= item.trigger;
                        if (!isVisible) return null;
                        const isNew = t < item.trigger + 0.8;
                        
                        return (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="flex gap-3 items-start text-xs py-1 shrink-0"
                          >
                            <div className={`p-1.5 rounded-lg shrink-0 ${item.color} relative`}>
                              {isNew && (
                                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-red-500 animate-ping" />
                              )}
                              <item.icon className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-text-secondary font-medium leading-normal">{item.text}</p>
                              <span className="text-[10px] text-text-muted mt-0.5 block font-mono">{item.time}</span>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Secure Document Vault Card */}
                  <div className="border border-border-blue/40 p-5 rounded-2xl bg-bg-secondary/40 flex flex-col gap-3 justify-between relative overflow-hidden group/vault">
                    
                    {/* Corner gradient glow */}
                    <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-accent-cyan/10 rounded-full blur-xl group-hover/vault:scale-125 transition-transform duration-500" />

                    <div className="flex justify-between items-start z-10">
                      <div>
                        <h5 className="font-bold text-sm text-text-main flex items-center gap-1">
                          Encrypted Deal Room
                        </h5>
                        <p className="text-[10px] text-text-muted mt-0.5">DRM & screenshot protection active</p>
                      </div>
                      <span className={`w-2.5 h-2.5 rounded-full ${t >= 4.0 ? "bg-emerald-500" : "bg-amber-400"} animate-pulse`} />
                    </div>

                    <div className="flex gap-2.5 z-10">
                      {/* Document 1: Audit.pdf */}
                      <div className="flex-1 relative">
                        {/* Unlock ring effect */}
                        <AnimatePresence>
                          {t >= 4.0 && t < 5.0 && (
                            <motion.span 
                              key="audit-unlock-ring"
                              initial={{ scale: 1, opacity: 1 }}
                              animate={{ scale: 1.15, opacity: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 1.0, ease: "easeOut" }}
                              className="absolute inset-0 border border-emerald-500 rounded-xl pointer-events-none z-10"
                            />
                          )}
                        </AnimatePresence>
                        <motion.div 
                          animate={{
                            scale: !auditLocked && t < 4.5 ? 1.03 : 1,
                            backgroundColor: auditLocked ? "#ffffff" : "rgba(236, 253, 245, 0.5)",
                            borderColor: auditLocked ? "var(--color-border)" : "rgba(16, 185, 129, 0.2)",
                          }}
                          transition={{ duration: 0.3 }}
                          className="border p-2.5 rounded-xl text-center flex flex-col items-center justify-center"
                        >
                          <span className="block text-[11px] font-bold text-text-main flex items-center gap-1 font-mono">
                            {auditLocked ? <Lock className="w-3.5 h-3.5 text-text-muted shrink-0" /> : <Unlock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                            Audit.pdf
                          </span>
                          <span className={`text-[9.5px] font-semibold mt-0.5 ${auditLocked ? 'text-text-muted' : 'text-emerald-700'}`}>
                            {auditLocked ? "Locked NDA" : "NDA Signed"}
                          </span>
                        </motion.div>
                      </div>

                      {/* Document 2: CapTable.xlsx */}
                      <div className="flex-1 relative">
                        {/* Unlock ring effect */}
                        <AnimatePresence>
                          {t >= 6.2 && t < 7.2 && (
                            <motion.span 
                              key="captable-unlock-ring"
                              initial={{ scale: 1, opacity: 1 }}
                              animate={{ scale: 1.15, opacity: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 1.0, ease: "easeOut" }}
                              className="absolute inset-0 border border-emerald-500 rounded-xl pointer-events-none z-10"
                            />
                          )}
                        </AnimatePresence>
                        <motion.div 
                          animate={{
                            scale: !capTableLocked && t < 6.7 ? 1.03 : 1,
                            backgroundColor: capTableLocked ? "#ffffff" : "rgba(236, 253, 245, 0.5)",
                            borderColor: capTableLocked ? "var(--color-border)" : "rgba(16, 185, 129, 0.2)",
                          }}
                          transition={{ duration: 0.3 }}
                          className="border p-2.5 rounded-xl text-center flex flex-col items-center justify-center"
                        >
                          <span className="block text-[11px] font-bold text-text-main flex items-center gap-1 font-mono">
                            {capTableLocked ? <Lock className="w-3.5 h-3.5 text-text-muted shrink-0" /> : <Unlock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                            CapTable.xlsx
                          </span>
                          <span className={`text-[9.5px] font-semibold mt-0.5 ${capTableLocked ? 'text-text-muted' : 'text-emerald-700'}`}>
                            {capTableLocked ? "Locked NDA" : "NDA Signed"}
                          </span>
                        </motion.div>
                      </div>
                    </div>
                    
                    <a href="#doc-vault" className="text-[10px] font-bold text-primary-blue hover:text-blue-700 flex items-center gap-1 mt-1.5 group/link z-10">
                      <span>Manage security credentials</span>
                      <ArrowRight className="w-3 h-3 transform group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
