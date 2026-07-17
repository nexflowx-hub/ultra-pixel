"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  Plus,
  Minus,
  Trash2,
  Globe,
  Gamepad2,
  Plane,
  Sparkles,
  Monitor,
  Briefcase,
  Gift,
  Workflow,
  ChevronRight,
} from "lucide-react";

import Logo from "@/components/store/Logo";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";
import { useCartStore, type CartItem } from "@/store/cart";

// ──────────────────────────────────────────────
// Types & Data
// ──────────────────────────────────────────────

interface NavCategory {
  name: string;
  icon: React.ReactNode;
  items: string[];
}

const storeCategories: NavCategory[] = [
  {
    name: "Gaming",
    icon: <Gamepad2 className="size-5 text-neon-purple" />,
    items: ["Consolas", "Acessórios", "Jogos"],
  },
  {
    name: "Travel Tech",
    icon: <Plane className="size-5 text-neon-cyan" />,
    items: ["Acessórios Nómadas Digitais"],
  },
  {
    name: "Vibe Tech",
    icon: <Sparkles className="size-5 text-neon-magenta" />,
    items: ["Gadgets Digitais"],
  },
  {
    name: "PC Store",
    icon: <Monitor className="size-5 text-neon-orange" />,
    items: ["Notebooks", "Periféricos"],
  },
  {
    name: "Office",
    icon: <Briefcase className="size-5 text-neon-green" />,
    items: ["Papelaria", "Organização"],
  },
  {
    name: "Gift Cards",
    icon: <Gift className="size-5 text-neon-purple" />,
    items: ["Todas as Gift Cards"],
  },
];

type Locale = "pt" | "en";

interface LocaleOption {
  code: Locale;
  flag: string;
  label: string;
  currency: string;
}

const locales: LocaleOption[] = [
  { code: "pt", flag: "🇵🇹", label: "EUR", currency: "EUR" },
  { code: "en", flag: "🇬🇧", label: "GBP", currency: "GBP" },
];

// ──────────────────────────────────────────────
// Cart Drawer Content
// ──────────────────────────────────────────────

function CartDrawerContent() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, getSubtotal, getItemCount, closeCart } =
    useCartStore();

  const subtotal = getSubtotal();
  const count = getItemCount();
  const isEmpty = items.length === 0;

  return (
    <div className="flex h-full flex-col">
      <DrawerHeader className="border-b border-white/[0.06] px-6 py-4">
        <div className="flex items-center justify-between">
          <DrawerTitle className="text-lg font-semibold text-white">
            Carrinho de Compras
          </DrawerTitle>
          <span className="text-sm text-zinc-400">
            {count} {count === 1 ? "artigo" : "artigos"}
          </span>
        </div>
      </DrawerHeader>

      <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-4">
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ShoppingCart className="mb-4 size-16 text-zinc-700" />
            <p className="text-lg font-medium text-zinc-400">
              O carrinho está vazio
            </p>
            <p className="mt-1 text-sm text-zinc-600">
              Adiciona produtos incríveis ao teu carrinho!
            </p>
            <DrawerClose asChild>
              <Button
                variant="outline"
                className="mt-6 rounded-xl border-white/[0.1] text-white hover:bg-white/[0.05]"
                onClick={closeCart}
              >
                Continuar a Comprar
              </Button>
            </DrawerClose>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item: CartItem) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex gap-4 rounded-2xl bg-white/[0.03] p-3 border border-white/[0.06]"
              >
                {/* Product Image */}
                <div className="relative size-20 flex-shrink-0 overflow-hidden rounded-xl bg-zinc-900">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div className="pr-2">
                    <h4 className="truncate text-sm font-medium text-white">
                      {item.name}
                    </h4>
                    <p className="mt-0.5 text-sm font-semibold text-gradient-ultra">
                      {subtotal >= 0
                        ? item.priceEur.toFixed(2)
                        : "0.00"}{" "}
                      EUR
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/[0.08] text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="min-w-[2rem] text-center text-sm font-medium text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/[0.08] text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {!isEmpty && (
        <DrawerFooter className="border-t border-white/[0.06] px-6 py-4 gap-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-400">Subtotal</span>
            <span className="text-lg font-bold text-white">
              {subtotal.toFixed(2)} EUR
            </span>
          </div>
          <p className="text-xs text-zinc-600">
            Taxas e envio calculados na finalização da compra
          </p>
          <Button
            onClick={() => {
              closeCart();
              router.push("/checkout");
            }}
            className="w-full rounded-xl py-5 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all hover:scale-[1.02] active:scale-[0.98] min-h-[44px]"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            Finalizar Compra
          </Button>
          <DrawerClose asChild>
            <Button
              variant="ghost"
              className="w-full text-zinc-400 hover:text-white"
              onClick={closeCart}
            >
              Continuar a Comprar
            </Button>
          </DrawerClose>
        </DrawerFooter>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────
// Mega Menu
// ──────────────────────────────────────────────

function MegaMenu() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute left-1/2 top-full mt-2 w-[min(90vw,680px)] -translate-x-1/2 bg-zinc-950/95 backdrop-blur-2xl border border-white/[0.08] rounded-3xl shadow-2xl p-6"
    >
      <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
        {storeCategories.map((category) => (
          <div key={category.name} className="group">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06] group-hover:bg-white/[0.08] transition-colors">
                {category.icon}
              </div>
              <h3 className="text-sm font-semibold text-white">
                {category.name}
              </h3>
            </div>
            <ul className="space-y-1 ml-1">
              {category.items.map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="block rounded-lg px-2.5 py-2 min-h-[36px] sm:min-h-[44px] text-sm text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Search Overlay
// ──────────────────────────────────────────────

function SearchOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-[70] mx-auto w-[calc(100%-2rem)] sm:w-[min(90vw,600px)] px-0"
          >
            <div className="flex items-center gap-3 rounded-2xl bg-zinc-900/95 backdrop-blur-xl border border-white/[0.1] px-5 py-4 shadow-2xl">
              <Search className="size-5 text-zinc-500 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Pesquisar produtos, categorias..."
                className="flex-1 bg-transparent text-white placeholder:text-zinc-500 text-base outline-none"
                onKeyDown={(e) => {
                  if (e.key === "Escape") onClose();
                }}
              />
              <button
                onClick={onClose}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-zinc-500 hover:bg-white/[0.05] hover:text-white transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ──────────────────────────────────────────────
// Mobile Navigation
// ──────────────────────────────────────────────

function MobileNav({ onClose }: { onClose: () => void }) {
  const [storeOpen, setStoreOpen] = useState(false);

  return (
    <nav className="flex flex-col gap-1 px-2 pt-2">
      {/* Store with collapsible categories */}
      <div>
        <button
          onClick={() => setStoreOpen(!storeOpen)}
          className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 min-h-[44px] text-base font-medium text-white transition-colors hover:bg-white/[0.05]"
        >
          <span>Store</span>
          <motion.div
            animate={{ rotate: storeOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="size-4 text-zinc-400" />
          </motion.div>
        </button>
        <AnimatePresence>
          {storeOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="ml-4 space-y-0.5 py-1">
                {storeCategories.map((category) => (
                  <div key={category.name}>
                    <div className="flex items-center gap-2.5 px-4 py-3 min-h-[44px]">
                      {category.icon}
                      <span className="text-sm font-medium text-zinc-300">
                        {category.name}
                      </span>
                    </div>
                    <div className="ml-7 space-y-0.5">
                      {category.items.map((item) => (
                        <Link
                          key={item}
                          href="#"
                          className="block rounded-lg px-4 py-2.5 min-h-[40px] text-sm text-zinc-500 transition-colors hover:bg-white/[0.04] hover:text-zinc-300"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Separator className="my-1 bg-white/[0.06]" />

      {/* Simple links */}
      <Link
        href="#workflows"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById('workflows');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }}
        className="block rounded-xl px-4 py-3.5 min-h-[44px] text-base font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
      >
        <span className="inline-flex items-center gap-2">
          <Workflow className="size-4" />
          Workflows
        </span>
      </Link>
      <Link
        href="#"
        className="block rounded-xl px-4 py-3.5 min-h-[44px] text-base font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
      >
        Comunidade
      </Link>
      <Link
        href="#"
        className="block rounded-xl px-4 py-3.5 min-h-[44px] text-base font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
      >
        Ultra Intel
        <span className="ml-2 text-xs text-zinc-600">Blog</span>
      </Link>
    </nav>
  );
}

// ──────────────────────────────────────────────
// Main Header Component
// ──────────────────────────────────────────────

export default function Header() {
  // Cart
  const { isOpen: cartOpen, openCart, closeCart } = useCartStore();
  const itemCount = useCartStore((s) => s.getItemCount());

  // Search
  const [searchOpen, setSearchOpen] = useState(false);

  // Mobile nav
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Mega menu
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const megaMenuTimeout = useRef<NodeJS.Timeout | null>(null);

  // Locale
  const [localeOpen, setLocaleOpen] = useState(false);
  const [selectedLocale, setSelectedLocale] = useState<LocaleOption>(
    locales[0]
  );
  const localeRef = useRef<HTMLDivElement>(null);

  // Close locale on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (localeRef.current && !localeRef.current.contains(e.target as Node)) {
        setLocaleOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close search on Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  // Mega menu hover handlers
  const handleMegaEnter = useCallback(() => {
    if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    setMegaMenuOpen(true);
  }, []);

  const handleMegaLeave = useCallback(() => {
    megaMenuTimeout.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 150);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <nav className="bg-black/60 backdrop-blur-xl border-b border-white/[0.06]">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
            {/* ── Left: Logo ── */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <Logo size="md" />
            </Link>

            {/* ── Center: Desktop Nav ── */}
            <div className="hidden lg:flex items-center gap-1">
              {/* Store with Mega Menu */}
              <div
                className="relative"
                onMouseEnter={handleMegaEnter}
                onMouseLeave={handleMegaLeave}
              >
                <button
                  className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                  onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                >
                  <span>Store</span>
                  <motion.div
                    animate={{ rotate: megaMenuOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="size-3.5" />
                  </motion.div>
                </button>

                {/* Underline indicator */}
                {megaMenuOpen && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                  />
                )}

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {megaMenuOpen && (
                    <div
                      className="pt-2"
                      onMouseEnter={handleMegaEnter}
                      onMouseLeave={handleMegaLeave}
                    >
                      <MegaMenu />
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Workflows Digitais */}
              <Link
                href="#workflows"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('workflows');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="relative rounded-xl px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white group"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Workflow className="size-4" />
                  Workflows
                </span>
                <span className="absolute bottom-0 left-4 right-4 h-0.5 scale-x-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-transform group-hover:scale-x-100" />
              </Link>

              {/* Comunidade */}
              <Link
                href="#"
                className="relative rounded-xl px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white group"
              >
                <span>Comunidade</span>
                <span className="absolute bottom-0 left-4 right-4 h-0.5 scale-x-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-transform group-hover:scale-x-100" />
              </Link>

              {/* Ultra Intel (Blog) */}
              <Link
                href="#"
                className="relative rounded-xl px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white group"
              >
                <span>Ultra Intel</span>
                <span className="ml-1.5 rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-zinc-500 uppercase">
                  Blog
                </span>
                <span className="absolute bottom-0 left-4 right-4 h-0.5 scale-x-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-transform group-hover:scale-x-100" />
              </Link>
            </div>

            {/* ── Right: Actions ── */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchOpen(true)}
                className="flex size-10 items-center justify-center rounded-xl text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                aria-label="Pesquisar"
              >
                <Search className="size-[18px]" />
              </motion.button>

              {/* Locale Selector */}
              <div ref={localeRef} className="relative hidden sm:block">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setLocaleOpen(!localeOpen)}
                  className="flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                  aria-label="Selecionar idioma e moeda"
                >
                  <Globe className="size-[18px]" />
                  <span className="text-xs font-medium">
                    {selectedLocale.flag} {selectedLocale.label}
                  </span>
                </motion.button>

                <AnimatePresence>
                  {localeOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 4, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-40 rounded-2xl bg-zinc-900/95 backdrop-blur-2xl border border-white/[0.08] shadow-2xl p-1.5 overflow-hidden"
                    >
                      {locales.map((loc) => (
                        <button
                          key={loc.code}
                          onClick={() => {
                            setSelectedLocale(loc);
                            setLocaleOpen(false);
                          }}
                          className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                            selectedLocale.code === loc.code
                              ? "bg-white/[0.06] text-white"
                              : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                          }`}
                        >
                          <span className="text-base">{loc.flag}</span>
                          <span className="font-medium">{loc.label}</span>
                          <span className="text-xs text-zinc-600">
                            {loc.currency}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Cart Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={openCart}
                className="relative flex size-10 items-center justify-center rounded-xl text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                aria-label="Carrinho de compras"
              >
                <ShoppingCart className="size-[18px]" />
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 flex size-[18px] items-center justify-center rounded-full bg-purple-500 text-[10px] font-bold text-white ring-2 ring-black"
                  >
                    {itemCount > 9 ? "9+" : itemCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Mobile Menu Trigger */}
              <div className="lg:hidden">
                <Sheet
                  open={mobileNavOpen}
                  onOpenChange={setMobileNavOpen}
                >
                  <SheetTrigger asChild>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex size-10 items-center justify-center rounded-xl text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                      aria-label="Menu de navegação"
                    >
                      <Menu className="size-5" />
                    </motion.button>
                  </SheetTrigger>
                  <SheetContent
                    side="left"
                    className="w-[280px] sm:w-[320px] md:w-[360px] bg-zinc-950/98 backdrop-blur-2xl border-r border-white/[0.06] p-0"
                  >
                    <SheetHeader className="px-6 pt-6 pb-2">
                      <SheetTitle asChild>
                        <Logo size="md" />
                      </SheetTitle>
                    </SheetHeader>
                    <MobileNav onClose={() => setMobileNavOpen(false)} />
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      {/* Cart Drawer */}
      <Drawer open={cartOpen} onOpenChange={(open) => !open && closeCart()}>
        <DrawerContent
          direction="right"
          className="top-0 bottom-0 right-0 left-auto h-full w-[min(90vw,420px)] max-w-none rounded-none border-l border-white/[0.06] bg-zinc-950/98 backdrop-blur-2xl"
          style={{
            marginTop: 0,
            marginBottom: 0,
            maxHeight: "100vh",
            borderRadius: 0,
          }}
        >
          <CartDrawerContent />
        </DrawerContent>
      </Drawer>

    </>
  );
}
