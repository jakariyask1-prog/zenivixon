import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

/**
 * Crisp vector ZX monogram matching ZENIVIXON's brand geometry.
 * Automatically adapts contrast for Light & Dark modes with zero raster weight.
 */
export function BrandMark({ className }: BrandMarkProps) {
  const uid = useId().replace(/:/g, "");
  const xGradId = `zx-x-${uid}`;
  const zGradId = `zx-z-${uid}`;
  const triGradId = `zx-tri-${uid}`;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0 select-none", className)}
    >
      <defs>
        <linearGradient id={zGradId} x1="6" y1="9" x2="26" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="currentColor" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id={xGradId} x1="20" y1="16" x2="41" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={triGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>

      {/* Bottom-left micro accent triangle */}
      <path d="M5 39L9.5 34.5V39H5Z" fill={`url(#${triGradId})`} />

      {/* Top-right micro accent triangle */}
      <path d="M36 9H42.5L39.25 14L36 9Z" fill={`url(#${triGradId})`} />

      {/* Geometric 'Z' stroke (adapts via text color: deep navy in light, crisp white in dark) */}
      <path
        d="M11 10.5H31.5L16.2 33.5H25.2L21.5 39H8.5L23.5 16H11V10.5Z"
        fill={`url(#${zGradId})`}
        className="text-[#0B1B3B] dark:text-slate-100"
      />

      {/* Overlapping electric-blue/cyan 'X' */}
      <path
        d="M27.8 20.5L31.4 24.4L36.8 16.5H42.5L34.3 28.2L42.5 39H36.3L30.8 31.6L25.2 39H19.4L27.9 27.6L24.2 23.6L27.8 20.5Z"
        fill={`url(#${xGradId})`}
      />
    </svg>
  );
}
