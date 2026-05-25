"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  icon,
  iconPosition = "right",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
  
  const variants = {
    primary: "bg-primary-blue text-white hover:bg-blue-700 shadow-md hover:shadow-lg focus:ring-primary-blue/50 border border-transparent",
    secondary: "bg-bg-secondary text-primary-blue hover:bg-blue-100/80 focus:ring-blue-200 border border-soft-blue-border",
    outline: "bg-transparent text-text-main border border-border-default hover:bg-bg-secondary focus:ring-blue-100",
    ghost: "bg-transparent text-text-secondary hover:bg-bg-secondary hover:text-text-main focus:ring-blue-100 border border-transparent",
    gold: "bg-accent-gold text-primary-dark hover:bg-[#C2974B] shadow-md hover:shadow-lg focus:ring-accent-gold/50 border border-transparent",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && iconPosition === "left" && <span className="mr-2 inline-flex">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="ml-2 inline-flex">{icon}</span>}
    </motion.button>
  );
}
