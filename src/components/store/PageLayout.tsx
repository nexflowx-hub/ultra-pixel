"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

// ──────────────────────────────────────────────
// PageLayout — Reusable wrapper for info pages
// (FAQ, Shipping, Returns, Terms, Privacy, etc.)
// ──────────────────────────────────────────────

interface PageLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export default function PageLayout({ children, title, subtitle }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#050505]">
      <main className="flex-1 py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back link */}
          <motion.a
            href="/"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Voltar à Store</span>
          </motion.a>

          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-10"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              {title}
            </h1>
            {subtitle && (
              <p className="text-zinc-500 text-sm md:text-base">{subtitle}</p>
            )}
            <div className="h-px w-24 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 opacity-60 mt-6" />
          </motion.div>

          {/* Page content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="prose-sm"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}