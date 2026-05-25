"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: string; // e.g. "500+", "$50M+", "30+"
  className?: string;
}

export function AnimatedCounter({ value, className = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState("");

  useEffect(() => {
    if (!isInView) return;

    // Parse the number and prefix/suffix from value
    // e.g. "$50M+" -> prefix "$", number 50, suffix "M+"
    // e.g. "500+" -> prefix "", number 500, suffix "+"
    // e.g. "120+" -> prefix "", number 120, suffix "+"
    const match = value.match(/^([^0-9]*)([0-9,.]+)([^0-9]*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const prefix = match[1];
    const rawNumber = parseFloat(match[2].replace(/,/g, ""));
    const suffix = match[3];

    let start = 0;
    const duration = 1500; // ms
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: outQuad
      const easedProgress = progress * (2 - progress);
      const currentVal = Math.floor(start + easedProgress * (rawNumber - start));

      // Format with commas if original had it
      const formattedVal = match[2].includes(",")
        ? currentVal.toLocaleString()
        : currentVal.toString();

      setDisplayValue(`${prefix}${formattedVal}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(value); // Ensure exact final value is set
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <span ref={ref} className={`font-space font-semibold tracking-tight ${className}`}>
      {displayValue || value}
    </span>
  );
}
