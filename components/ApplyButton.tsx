"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

export function ApplyButton({
  href,
  children,
  size = "md",
  variant = "solid",
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  size?: "sm" | "md";
  variant?: "solid" | "light";
  className?: string;
  ariaLabel?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });

  function onMove(e: React.MouseEvent) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  }
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const pad =
    size === "sm"
      ? "px-[18px] py-[9px] text-[14.5px]"
      : "px-8 py-[15px] text-base";
  const glow =
    variant === "light"
      ? "0 0 40px rgba(255,255,255,0.35)"
      : "0 0 34px rgba(66,99,235,0.65)";

  return (
    <motion.a
      ref={ref}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      whileHover={{ y: -2, boxShadow: glow }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-paper font-medium text-ink transition-colors will-change-transform ${pad} ${className}`}
    >
      {children}
    </motion.a>
  );
}
