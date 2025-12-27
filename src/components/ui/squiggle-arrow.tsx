"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface SquiggleArrowProps {
  className?: string;
  color?: string;
  strokeWidth?: number;
  direction?: "right" | "left" | "up" | "down";
}

export function SquiggleArrow({
  className,
  color = "currentColor",
  strokeWidth = 2,
  direction = "right",
}: SquiggleArrowProps) {
  const rotation = {
    right: 0,
    down: 90,
    left: 180,
    up: 270,
  };

  return (
    <motion.svg
      viewBox="0 0 120 40"
      fill="none"
      className={cn("w-24 h-10", className)}
      style={{ transform: `rotate(${rotation[direction]}deg)` }}
      initial="hidden"
      animate="visible"
    >
      {/* Squiggly line */}
      <motion.path
        d="M8 20 Q 20 8, 32 20 T 56 20 T 80 20 T 100 20"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
              pathLength: { duration: 0.8, ease: "easeInOut" },
              opacity: { duration: 0.2 },
            },
          },
        }}
      />
      {/* Arrow head */}
      <motion.path
        d="M95 12 L108 20 L95 28"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
              pathLength: { duration: 0.3, ease: "easeOut", delay: 0.6 },
              opacity: { duration: 0.1, delay: 0.6 },
            },
          },
        }}
      />
    </motion.svg>
  );
}

export function HandDrawnArrow({
  className,
  color = "currentColor",
  strokeWidth = 2.5,
}: SquiggleArrowProps) {
  return (
    <motion.svg
      viewBox="0 0 100 60"
      fill="none"
      className={cn("w-20 h-12", className)}
      initial="hidden"
      animate="visible"
    >
      {/* Curved arrow body */}
      <motion.path
        d="M10 45 C 25 45, 35 15, 55 15 C 75 15, 80 30, 85 25"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
              pathLength: { duration: 0.6, ease: "easeInOut" },
              opacity: { duration: 0.2 },
            },
          },
        }}
      />
      {/* Arrow head */}
      <motion.path
        d="M78 18 L88 24 L82 34"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
              pathLength: { duration: 0.25, ease: "easeOut", delay: 0.5 },
              opacity: { duration: 0.1, delay: 0.5 },
            },
          },
        }}
      />
    </motion.svg>
  );
}
