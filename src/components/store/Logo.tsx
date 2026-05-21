"use client";

import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
}

const sizeConfig = {
  sm: {
    main: "text-xl",
    sub: "text-xs",
    gap: "gap-0",
    tracking: "tracking-tight",
    uGlow: "drop-shadow-[0_0_6px_rgba(168,85,247,0.5)]",
    pGlow: "drop-shadow-[0_0_6px_rgba(236,72,153,0.4)]",
  },
  md: {
    main: "text-lg sm:text-xl",
    sub: "text-xs sm:text-sm",
    gap: "gap-0",
    tracking: "tracking-tight",
    uGlow: "drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]",
    pGlow: "drop-shadow-[0_0_8px_rgba(236,72,153,0.4)]",
  },
  lg: {
    main: "text-3xl sm:text-4xl md:text-5xl",
    sub: "text-sm sm:text-base md:text-lg",
    gap: "gap-1",
    tracking: "tracking-tighter",
    uGlow: "drop-shadow-[0_0_12px_rgba(168,85,247,0.6)]",
    pGlow: "drop-shadow-[0_0_12px_rgba(236,72,153,0.5)]",
  },
};

export default function Logo({ size = "md" }: LogoProps) {
  const cfg = sizeConfig[size];

  return (
    <div className={`flex items-baseline ${cfg.gap}`}>
      {/* "UP" in bold stylized letters */}
      <span className={`flex items-baseline ${cfg.main} font-extrabold ${cfg.tracking}`}>
        {/* U — purple glow */}
        <span
          className={`inline-block ${cfg.uGlow}`}
          style={{
            background: "linear-gradient(135deg, #c084fc 0%, #a855f7 50%, #9333ea 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          U
        </span>

        {/* P — magenta/cyan glow */}
        <span
          className={`inline-block ${cfg.pGlow}`}
          style={{
            background: "linear-gradient(135deg, #ec4899 0%, #f472b6 40%, #06b6d4 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          P
        </span>
      </span>

      {/* ".digital" in smaller gradient text */}
      <span
        className={`${cfg.sub} font-bold ${cfg.tracking} text-gradient-ultra opacity-90`}
      >
        .digital
      </span>
    </div>
  );
}
