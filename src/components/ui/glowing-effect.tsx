"use client";

import { useEffect, useRef } from "react";

export const GlowingEffect = ({
  spread = 40,
  glow = true,
  disabled = false,
  borderWidth = 1.5,
  color = "rgba(16, 185, 129, 0.4)", // Emerald color for this portfolio
  className = "",
}: {
  spread?: number;
  glow?: boolean;
  disabled?: boolean;
  borderWidth?: number;
  color?: string;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || disabled || !glow) return;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [disabled, glow]);

  if (disabled || !glow) return null;

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${className}`}
      style={{
        background: `radial-gradient(${spread}px circle at var(--x, 50%) var(--y, 50%), ${color}, transparent 100%)`,
        padding: `${borderWidth}px`,
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        zIndex: 50,
      }}
    >
      <div className="w-full h-full bg-transparent rounded-[inherit]" />
    </div>
  );
};
