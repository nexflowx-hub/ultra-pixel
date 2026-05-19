"use client";

import { useSyncExternalStore, useCallback, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplashLoader from "./SplashLoader";

// ──────────────────────────────────────────────
// Hydration-safe hooks using useSyncExternalStore
// ──────────────────────────────────────────────

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
}

// ──────────────────────────────────────────────
// Splash Visibility Store (external store pattern)
// ──────────────────────────────────────────────

type SplashPhase = "idle" | "splash" | "content";

let currentPhase: SplashPhase = "idle";
const listeners = new Set<() => void>();

function getPhaseSnapshot(): SplashPhase {
  if (typeof window === "undefined") return "idle";
  if (currentPhase === "idle") {
    currentPhase = sessionStorage.getItem("ultrapixel-splash-shown")
      ? "content"
      : "splash";
  }
  return currentPhase;
}

function getPhaseServerSnapshot(): SplashPhase {
  return "idle";
}

function subscribeToPhase(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function setPhase(phase: SplashPhase) {
  currentPhase = phase;
  listeners.forEach((fn) => fn());
}

// ──────────────────────────────────────────────
// SplashWrapper
// ──────────────────────────────────────────────

export default function SplashWrapper({ children }: { children: ReactNode }) {
  const mounted = useIsMounted();
  const phase = useSyncExternalStore(subscribeToPhase, getPhaseSnapshot, getPhaseServerSnapshot);

  const handleSplashComplete = useCallback(() => {
    sessionStorage.setItem("ultrapixel-splash-shown", "true");
    setPhase("content");
  }, []);

  // Server / pre-mount: render nothing to prevent hydration mismatch
  if (!mounted || phase === "idle") {
    return null;
  }

  return (
    <>
      {/* Splash Screen */}
      <AnimatePresence>
        {phase === "splash" && (
          <SplashLoader onComplete={handleSplashComplete} />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <AnimatePresence>
        {phase === "content" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
