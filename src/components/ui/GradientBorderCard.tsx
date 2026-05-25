"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface GradientBorderCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  gradientColors?: string;
  glow?: boolean;
}

export function GradientBorderCard({
  children,
  gradientColors = "from-primary-blue via-accent-indigo to-accent-cyan",
  glow = true,
  className = "",
  ...props
}: GradientBorderCardProps) {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    setMouseX(e.clientX - left);
    setMouseY(e.clientY - top);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative p-[1px] rounded-3xl overflow-hidden bg-border-default hover:bg-transparent transition-colors duration-500 ${className}`}
      {...props}
    >
      {/* Moving Border Gradient */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-r ${gradientColors} opacity-0 pointer-events-none`}
        animate={{
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        style={{
          background: isHovered
            ? `radial-gradient(250px circle at ${mouseX}px ${mouseY}px, var(--color-primary), var(--color-accent-cyan), transparent)`
            : "",
        }}
      />

      {/* Main Card Content */}
      <div className="relative bg-white rounded-[23px] p-6 md:p-8 h-full z-10">
        {children}
      </div>

      {/* Soft Glow Under Card */}
      {glow && (
        <motion.div
          className={`absolute -inset-4 bg-gradient-to-r ${gradientColors} filter blur-xl opacity-0 z-0 pointer-events-none`}
          animate={{
            opacity: isHovered ? 0.08 : 0,
          }}
          transition={{ duration: 0.4 }}
        />
      )}
    </div>
  );
}
