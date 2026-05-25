"use client";

import React from "react";
import { motion } from "framer-motion";
import { TRUST_PARTNERS } from "@/lib/constants";
import {
  User,
  ShieldCheck,
  Activity,
  Briefcase,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export default function TrustLogoStrip() {
  // Duplicate partners to ensure seamless marquee loop
  const marqueeItems = [...TRUST_PARTNERS, ...TRUST_PARTNERS];

  return (
    <section className="py-10 bg-bg-main/30 border-y border-border-default/50 overflow-hidden relative">
      <div className="premium-container flex flex-col items-center gap-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted text-center"
        >
          Trusted by founders, investors, advisors, and business owners
        </motion.p>
        
        {/* Marquee Container */}
        <div className="w-full relative flex items-center overflow-hidden py-3">
          {/* Left/Right Fade Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-bg-main via-bg-main/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-bg-main via-bg-main/80 to-transparent z-10 pointer-events-none" />

          {/* Marquee Row */}
          <div className="flex gap-6 items-center w-max animate-marquee">
            {marqueeItems.map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="flex items-center gap-3.5 px-6 py-3.5 rounded-2xl bg-white border border-border-default/60 shadow-sm hover:border-primary-blue/30 hover:shadow-md transition-all duration-300 min-w-[210px] select-none group"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                  partner.type === "Investment Network" ? "bg-blue-50 text-primary-blue" :
                  partner.type === "Founder Pool" ? "bg-amber-50 text-amber-600" :
                  partner.type === "Deal Advisory" ? "bg-emerald-50 text-emerald-600" :
                  partner.type === "Private Markets" ? "bg-cyan-50 text-cyan-600" :
                  partner.type === "M&A Advisors" ? "bg-indigo-50 text-indigo-600" :
                  "bg-rose-50 text-rose-600"
                }`}>
                  {partner.type === "Investment Network" && <User className="w-[18px] h-[18px]" />}
                  {partner.type === "Founder Pool" && <ShieldCheck className="w-[18px] h-[18px]" />}
                  {partner.type === "Deal Advisory" && <Activity className="w-[18px] h-[18px]" />}
                  {partner.type === "Private Markets" && <Briefcase className="w-[18px] h-[18px]" />}
                  {partner.type === "M&A Advisors" && <Sparkles className="w-[18px] h-[18px]" />}
                  {partner.type === "Private Equity" && <TrendingUp className="w-[18px] h-[18px]" />}
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-semibold text-[13px] text-text-main tracking-tight font-space leading-snug">
                    {partner.name}
                  </span>
                  <span className="text-[9px] text-text-muted mt-0.5 uppercase tracking-wider font-mono leading-none">
                    {partner.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inline styles for keyframe animation */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
