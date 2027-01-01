"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export function AnimatedLogoText() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.span
      initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="inline-flex items-center h-6 font-heading font-extrabold text-lg tracking-[0.14em] bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#2563EB] dark:from-white dark:via-slate-100 dark:to-cyan-300 bg-clip-text text-transparent transition-all duration-300 group-hover:from-blue-600 group-hover:via-indigo-600 group-hover:to-cyan-500 dark:group-hover:from-cyan-300 dark:group-hover:via-blue-400 dark:group-hover:to-indigo-400 select-none"
    >
      ZENIVIXON
    </motion.span>
  );
}
