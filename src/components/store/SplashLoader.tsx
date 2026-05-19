"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ──────────────────────────────────────────────
// Particle System
// ──────────────────────────────────────────────

interface Particle {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
}

function Particles() {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 2,
      size: 2 + Math.random() * 3,
      opacity: 0.15 + Math.random() * 0.35,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-purple-400"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            bottom: "-4%",
            opacity: 0,
          }}
          animate={{
            y: [0, -(window?.innerHeight || 800) * (0.6 + Math.random() * 0.5)],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────
// Animation Variants
// ──────────────────────────────────────────────

const logoContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const letterVariants = {
  hidden: (direction: "left" | "right") => ({
    x: direction === "left" ? -80 : 80,
    opacity: 0,
  }),
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
      duration: 0.8,
    },
  },
};

const glowPulseVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: [0, 0.6, 0.3, 0.6, 0.4],
    scale: [0.8, 1.2, 1, 1.1, 1],
    transition: {
      duration: 1.5,
      ease: "easeInOut",
    },
  },
};

const ringVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: [0, 0.7, 0],
    scale: [0, 2.5, 3],
    transition: {
      duration: 1.2,
      delay: 1.5,
      ease: "easeOut",
    },
  },
};

const dotTextVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 2.5,
      ease: "easeOut",
    },
  },
};

const exitVariants = {
  hidden: { opacity: 1, y: 0 },
  exit: {
    opacity: 0,
    y: -30,
    transition: {
      duration: 0.5,
      delay: 3.5,
      ease: "easeInOut",
    },
  },
};

// ──────────────────────────────────────────────
// SplashLoader Component
// ──────────────────────────────────────────────

export default function SplashLoader({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<"playing" | "exiting">("playing");

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase("exiting");
      // Call onComplete after exit animation
      setTimeout(onComplete, 600);
    }, 4000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "exiting" ? (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center"
          variants={exitVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Particles */}
          <Particles />

          {/* Glow behind logo */}
          <motion.div
            className="absolute w-64 h-64 rounded-full bg-purple-600/30 blur-[80px]"
            variants={glowPulseVariants}
            initial="hidden"
            animate="visible"
          />

          {/* Logo container */}
          <div className="relative flex flex-col items-center">
            {/* UP Letters */}
            <motion.div
              className="relative"
              variants={logoContainerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Purple glow ring behind letters */}
              <motion.div
                className="absolute -inset-8 border-2 border-purple-500/30 rounded-full"
                variants={ringVariants}
                initial="hidden"
                animate="visible"
              />

              {/* Second ring */}
              <motion.div
                className="absolute -inset-14 border border-purple-500/15 rounded-full"
                animate={{
                  opacity: [0, 0.5, 0],
                  scale: [0, 2, 3.5],
                }}
                transition={{
                  duration: 1.5,
                  delay: 1.7,
                  ease: "easeOut",
                }}
              />

              <div className="flex items-center gap-1">
                <motion.span
                  className="text-7xl sm:text-8xl font-bold text-white tracking-tighter"
                  custom="left"
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                >
                  U
                </motion.span>
                <motion.span
                  className="text-7xl sm:text-8xl font-bold text-white tracking-tighter"
                  custom="right"
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                >
                  P
                </motion.span>
              </div>

              {/* Subtle underline glow */}
              <motion.div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 120, opacity: [0, 0.8, 0.4] }}
                transition={{ duration: 1, delay: 0.8 }}
              />
            </motion.div>

            {/* .digital text */}
            <motion.span
              className="text-lg sm:text-xl font-light text-gradient-ultra mt-3 tracking-[0.2em]"
              variants={dotTextVariants}
              initial="hidden"
              animate="visible"
            >
              .digital
            </motion.span>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="splash-exit"
          className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -30 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Keep the logo during exit */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1">
              <span className="text-7xl sm:text-8xl font-bold text-white tracking-tighter">
                U
              </span>
              <span className="text-7xl sm:text-8xl font-bold text-white tracking-tighter">
                P
              </span>
            </div>
            <span className="text-lg sm:text-xl font-light text-gradient-ultra mt-3 tracking-[0.2em]">
              .digital
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
