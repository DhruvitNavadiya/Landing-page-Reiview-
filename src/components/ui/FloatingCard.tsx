"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface FloatingCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  duration?: number;
  yOffset?: number;
  delay?: number;
}

export function FloatingCard({
  children,
  duration = 6,
  yOffset = 15,
  delay = 0,
  className = "",
  ...props
}: FloatingCardProps) {
  return (
    <motion.div
      animate={{
        y: [yOffset, -yOffset, yOffset],
      }}
      transition={{
        duration,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
        delay,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
