"use client";

import React from "react";
import { motion } from "framer-motion";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverGlow?: boolean;
  animateOnScroll?: boolean;
  delay?: number;
}

export function GlassCard({
  children,
  hoverGlow = false,
  animateOnScroll = false,
  delay = 0,
  className = "",
  ...props
}: GlassCardProps) {
  const cardContent = (
    <div
      className={`light-glass-card p-6 md:p-8 transition-all duration-300 ${
        hoverGlow ? "hover:border-primary-blue/30 hover:shadow-lg hover:shadow-primary-blue/5" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );

  if (animateOnScroll) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {cardContent}
      </motion.div>
    );
  }

  return cardContent;
}
