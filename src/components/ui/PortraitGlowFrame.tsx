"use client";

import React, { useRef, useState, useEffect } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PortraitGlowFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  delayMs?: number;
}

/**
 * Starts with a calm neutral border when entering the viewport,
 * then smoothly reveals a luminous rotating blue-cyan conic border after ~550ms.
 */
export function PortraitGlowFrame({
  children,
  className,
  innerClassName,
  delayMs = 550,
}: PortraitGlowFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();
  const [glowVisible, setGlowVisible] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => {
      setGlowVisible(true);
    }, delayMs);
    return () => clearTimeout(timer);
  }, [isInView, delayMs]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden bg-slate-200 dark:bg-slate-800 shadow-lg transition-shadow duration-700",
        glowVisible && "shadow-[0_12px_36px_-10px_rgba(37,99,235,0.35),0_0_20px_-4px_rgba(6,182,212,0.22)]",
        className
      )}
    >
      {/* Rotating Blue-Cyan Conic Beam (smoothly fades in after delayMs in viewport) */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute -inset-[55%] z-0 pointer-events-none transition-opacity duration-700 ease-out",
          glowVisible ? "opacity-100" : "opacity-0"
        )}
      >
        <div
          className={cn(
            "w-full h-full bg-[conic-gradient(from_0deg,transparent_0_110deg,#2563eb_210deg,#06b6d4_300deg,#3b82f6_360deg)]",
            !shouldReduceMotion && "animate-[spin_4s_linear_infinite]"
          )}
        />
      </div>

      {/* Inner Viewport Frame (3px border reveal) */}
      <div className={cn("absolute inset-[3px] z-10 overflow-hidden bg-slate-100 dark:bg-slate-950", innerClassName)}>
        {children}
      </div>
    </div>
  );
}
