"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-primary-dark text-white pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-primary-blue/10 blur-[120px] pointer-events-none z-0 gpu-accelerated-glow" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-accent-cyan/5 blur-[100px] pointer-events-none z-0 gpu-accelerated-glow" />

      <div className="premium-container relative z-10">
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Logo & Description Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Link href="#home" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-blue to-accent-cyan flex items-center justify-center shadow-lg shadow-primary-blue/30">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-lg md:text-xl tracking-tight text-white">
                Wiki<span className="text-accent-cyan">Capital</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm md:text-base leading-relaxed max-w-sm">
              WikiCapital helps founders, business owners, and investors discover, evaluate, and connect around verified investment opportunities.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 rounded-full bg-white/5 text-text-muted hover:bg-primary-blue hover:text-white transition-all duration-300">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 text-text-muted hover:bg-primary-blue hover:text-white transition-all duration-300">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 text-text-muted hover:bg-primary-blue hover:text-white transition-all duration-300">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 text-text-muted hover:bg-primary-blue hover:text-white transition-all duration-300">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Column 1: Platform */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-accent-gold">Platform</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#deals" className="text-text-muted hover:text-accent-cyan text-sm transition-colors duration-200">Explore Deals</Link>
              <Link href="#investors" className="text-text-muted hover:text-accent-cyan text-sm transition-colors duration-200">Find Investors</Link>
              <Link href="#business-for-sale" className="text-text-muted hover:text-accent-cyan text-sm transition-colors duration-200">Business for Sale</Link>
              <Link href="#pricing" className="text-text-muted hover:text-accent-cyan text-sm transition-colors duration-200">Pricing Models</Link>
            </nav>
          </div>

          {/* Links Column 2: Company */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-accent-gold">Company</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#about" className="text-text-muted hover:text-accent-cyan text-sm transition-colors duration-200">About Us</Link>
              <Link href="#contact" className="text-text-muted hover:text-accent-cyan text-sm transition-colors duration-200">Contact</Link>
              <Link href="#careers" className="text-text-muted hover:text-accent-cyan text-sm transition-colors duration-200">Careers</Link>
              <Link href="#press" className="text-text-muted hover:text-accent-cyan text-sm transition-colors duration-200">Press Kit</Link>
            </nav>
          </div>

          {/* Links Column 3: Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-accent-gold">Newsletter</h4>
            <p className="text-text-muted text-xs leading-relaxed mb-1">
              Subscribe to get periodic updates on new verified opportunities.
            </p>
            {subscribed ? (
              <div className="text-accent-cyan text-xs font-medium py-2">
                ✓ Thanks for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2.5 pl-10 pr-10 text-xs focus:outline-none focus:border-accent-cyan/50 text-white placeholder-text-muted transition-all duration-300"
                />
                <Mail className="absolute left-3 w-4 h-4 text-text-muted" />
                <button
                  type="submit"
                  className="absolute right-1 p-1.5 rounded-full bg-primary-blue hover:bg-blue-600 text-white transition-colors duration-200 cursor-pointer"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-10 text-xs text-text-muted">
          <p>© {new Date().getFullYear()} WikiCapital. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#privacy" className="hover:text-white transition-colors duration-200">Privacy Policy</Link>
            <Link href="#terms" className="hover:text-white transition-colors duration-200">Terms of Service</Link>
            <Link href="#disclaimer" className="hover:text-white transition-colors duration-200">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
