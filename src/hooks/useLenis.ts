"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function useLenis() {
  useEffect(() => {
    // Only run on client side
    if (typeof window === "undefined") return;

    // Initialize Lenis with optimized settings for a high-performance, snappy feel
    const lenis = new Lenis({
      duration: 0.9, // Snappier response (0.9s instead of 1.2s)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -11 * t)), // Faster ease-out curve
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95, // Controlled wheel speed
      touchMultiplier: 1.15, // Responsive touch response
    });

    // Native animation frame loop (highly optimized by browser compositor)
    let rafId: number;
    const update = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(update);
    };
    rafId = requestAnimationFrame(update);

    // Cleanup
    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);
}
