"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  APPLE_EASE,
  APPLE_VIEWPORT,
  headlineRevealVariants,
  unblurRevealVariants,
} from "@/lib/motion";

interface PackOption {
  id: "6-pack" | "12-pack" | "24-pack";
  label: string;
  cans: number;
  priceFormatted: string;
  perCanFormatted: string;
  volumeLabel: string;
  savingsLabel: string;
  note: string;
  badge?: string;
  visualCanCount: number;
  backdropFrame: string;
}

const PACK_OPTIONS: PackOption[] = [
  {
    id: "6-pack",
    label: "6-Pack",
    cans: 6,
    priceFormatted: "₹540",
    perCanFormatted: "₹90 / can",
    volumeLabel: "2.13 L · 6 × 355 ml",
    savingsLabel: "Starter Sleeve",
    note: "Chilled starter sleeve for crisp afternoon pours.",
    visualCanCount: 3,
    backdropFrame: "/images/hero%20section/ezgif-frame-001.png",
  },
  {
    id: "12-pack",
    label: "12-Pack",
    cans: 12,
    priceFormatted: "₹999",
    perCanFormatted: "₹83 / can",
    volumeLabel: "4.26 L · 12 × 355 ml",
    savingsLabel: "Save ₹81",
    note: "Our signature fridge allocation. Balanced for daily lift.",
    badge: "Most Chosen",
    visualCanCount: 5,
    backdropFrame: "/images/hero%20section/ezgif-frame-120.png",
  },
  {
    id: "24-pack",
    label: "24-Pack",
    cans: 24,
    priceFormatted: "₹1,899",
    perCanFormatted: "₹79 / can",
    volumeLabel: "8.52 L · 24 × 355 ml",
    savingsLabel: "Save ₹261",
    note: "Studio reserve case for gatherings and long weekends.",
    badge: "Best Value",
    visualCanCount: 7,
    backdropFrame: "/images/hero%20section/ezgif-frame-165.png",
  },
];

const SPEC_HIGHLIGHTS = [
  { label: "Cold-Chain", value: "4°C Dispatch" },
  { label: "Alloy", value: "355ml Brushed" },
  { label: "Formula", value: "Low Sugar" },
];

/**
 * Dynamic layered visual stage inside the Pack Configurator showing real Popsic
 * studio imagery morphing by selected pack allocation.
 */
function PackVisualStage({ activePack }: { activePack: PackOption }) {
  const canIndices = Array.from(
    { length: activePack.visualCanCount },
    (_, i) => i
  );
  const centerIndex = (activePack.visualCanCount - 1) / 2;

  return (
    <div className="relative h-[300px] sm:h-[360px] lg:h-full lg:min-h-[420px] w-full rounded-[26px] overflow-hidden border border-white/15 bg-[#3d1a00]/55 backdrop-blur-xl flex flex-col justify-between p-5 sm:p-6">
      {/* Dynamic blurred studio splash aura behind the pack */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePack.backdropFrame}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 0.38, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: APPLE_EASE }}
          className="pointer-events-none absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activePack.backdropFrame}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover blur-md scale-110"
          />
        </motion.div>
      </AnimatePresence>

      {/* Warm studio radial glow & vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(68%_65%_at_50%_52%,rgba(255,158,34,0.48)_0%,rgba(216,247,129,0.1)_46%,rgba(32,12,0,0.82)_100%)]"
      />

      {/* Top Stage Telemetry */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/30 backdrop-blur-xl border border-white/15 px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#fff5e6]/90">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d8f781]" />
          Chilled Studio Pack
        </span>

        <span className="rounded-full bg-black/30 backdrop-blur-xl border border-[#d8f781]/40 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#d8f781]">
          {activePack.savingsLabel}
        </span>
      </div>

      {/* Layered Real-Can Formation */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-3">
        {/* Ambient lime glow disc */}
        <div
          aria-hidden="true"
          className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-[radial-gradient(circle,rgba(216,247,129,0.28)_0%,rgba(255,158,34,0.14)_52%,transparent_75%)] blur-xl"
        />

        <div className="relative flex items-center justify-center w-full h-[200px] sm:h-[230px]">
          <AnimatePresence mode="popLayout">
            {canIndices.map((idx) => {
              const offset = idx - centerIndex;
              const absOffset = Math.abs(offset);
              const xShift = offset * (activePack.visualCanCount > 5 ? 24 : 34);
              const yShift = absOffset * 8;
              const scale = Math.max(0.72, 1 - absOffset * 0.085);
              const rotate = offset * 4.5;
              const zIndex = 20 - Math.round(absOffset * 3);
              const opacity = Math.max(0.58, 1 - absOffset * 0.14);

              return (
                <motion.div
                  key={`${activePack.id}-can-${idx}`}
                  initial={{
                    opacity: 0,
                    scale: 0.82,
                    y: 26,
                    x: xShift * 0.7,
                  }}
                  animate={{
                    opacity,
                    scale,
                    x: xShift,
                    y: yShift,
                    rotate,
                  }}
                  exit={{ opacity: 0, scale: 0.78, y: -18 }}
                  transition={{
                    type: "spring",
                    stiffness: 110,
                    damping: 18,
                    delay: absOffset * 0.03,
                  }}
                  style={{ zIndex }}
                  className="absolute w-[94px] sm:w-[112px] aspect-[3/4] rounded-[20px] overflow-hidden shadow-[0_22px_40px_-12px_rgba(0,0,0,0.65)] border border-[#d8f781]/30 will-change-transform"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/hero%20section/ezgif-frame-001.png"
                    alt="Popsic Sparkling Mango 355ml can"
                    className="h-full w-full object-cover object-center scale-[1.75]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10"
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Stage Spec Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-2 pt-3 border-t border-white/15">
        {SPEC_HIGHLIGHTS.map((spec) => (
          <div key={spec.label} className="text-left">
            <p className="text-[9px] font-medium tracking-[0.18em] uppercase text-[#fff5e6]/60">
              {spec.label}
            </p>
            <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-white">
              {spec.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Chapter 4: Studio Pack Configurator Showcase & Single-Line Footer.
 * Houses the only CTA pill ("Order Popsic") across the entire experience.
 */
export function PackConfigurator() {
  const [selectedId, setSelectedId] = useState<PackOption["id"]>("12-pack");
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const activePack =
    PACK_OPTIONS.find((pack) => pack.id === selectedId) ?? PACK_OPTIONS[1];

  const handleSelectPack = (id: PackOption["id"]) => {
    setSelectedId(id);
    setOrderConfirmed(false);
  };

  return (
    <section
      aria-label="Choose your Popsic pack"
      className="relative z-20 w-full pt-16 pb-12 sm:pt-24 sm:pb-16 px-6 sm:px-10"
    >
      <div className="mx-auto max-w-5xl">
        {/* Compact Editorial Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <motion.span
            variants={headlineRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={APPLE_VIEWPORT}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl border border-[#d8f781]/35 px-3.5 py-1 text-[10px] font-medium tracking-[0.2em] uppercase text-[#d8f781]"
          >
            Cold-Dispatched in Small Batches
          </motion.span>

          <motion.h2
            variants={headlineRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={APPLE_VIEWPORT}
            className="mt-4 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight leading-[1.06] text-white"
          >
            Pick your pour.
          </motion.h2>

          <motion.p
            variants={headlineRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={APPLE_VIEWPORT}
            className="mt-2.5 max-w-md text-xs sm:text-sm text-[#fff5e6]/85 leading-relaxed"
          >
            Select your chilled pack allocation. Shipped direct in recyclable
            brushed aluminum.
          </motion.p>
        </div>

        {/* Split Glassmorphic Configurator Console */}
        <motion.div
          variants={unblurRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={APPLE_VIEWPORT}
          className="relative rounded-[34px] p-4 sm:p-6 bg-white/10 backdrop-blur-2xl border border-white/20 lime-specular overflow-hidden"
        >
          {/* Specular lime top edge */}
          <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#d8f781]/75 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Left: Dynamic Layered Pack Visual Stage */}
            <div className="lg:col-span-6">
              <PackVisualStage activePack={activePack} />
            </div>

            {/* Right: Interactive Apple-Style Spec & Order Console */}
            <div className="lg:col-span-6 flex flex-col justify-between rounded-[26px] p-5 sm:p-7 bg-black/15 backdrop-blur-xl border border-white/15">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#d8f781]">
                    Configure Allocation
                  </span>
                  <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#fff5e6]/65">
                    355 ml Cans
                  </span>
                </div>

                {/* Stacked Interactive Pack Selector Rows with layoutId */}
                <div
                  role="tablist"
                  aria-label="Pack size selector"
                  className="mt-4 flex flex-col gap-2.5"
                >
                  {PACK_OPTIONS.map((pack) => {
                    const isSelected = pack.id === selectedId;
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectPack(pack.id)}
                        className={`relative w-full text-left rounded-2xl px-4 py-3.5 transition-colors duration-300 border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d8f781] ${
                          isSelected
                            ? "border-[#d8f781]/70 text-[#192303]"
                            : "border-white/15 bg-white/5 text-white hover:bg-white/10"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="activePackPill"
                            transition={{
                              type: "spring",
                              stiffness: 320,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-2xl bg-[#d8f781] shadow-[0_10px_28px_-6px_rgba(216,247,129,0.5)]"
                          />
                        )}

                        <div className="relative z-10 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span className="text-sm font-semibold tracking-tight">
                              {pack.label}
                            </span>
                            {pack.badge && (
                              <span
                                className={`rounded-full px-2 py-0.5 text-[9px] font-semibold tracking-[0.14em] uppercase ${
                                  isSelected
                                    ? "bg-[#192303]/12 text-[#192303]"
                                    : "bg-[#d8f781]/15 text-[#d8f781] border border-[#d8f781]/35"
                                }`}
                              >
                                {pack.badge}
                              </span>
                            )}
                          </div>

                          <div className="flex items-baseline gap-2">
                            <span
                              className={`text-[11px] font-medium ${
                                isSelected
                                  ? "text-[#192303]/75"
                                  : "text-[#fff5e6]/65"
                              }`}
                            >
                              {pack.perCanFormatted}
                            </span>
                            <span className="text-sm font-semibold tracking-tight">
                              {pack.priceFormatted}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Pack Summary & Primary Action Pill */}
              <div className="mt-6 pt-5 border-t border-white/15">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePack.id}
                    initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                    transition={{ duration: 0.3, ease: APPLE_EASE }}
                    className="flex items-end justify-between gap-4"
                  >
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#d8f781]">
                        {activePack.volumeLabel}
                      </p>
                      <p className="mt-1 text-xs text-[#fff5e6]/80 max-w-[230px]">
                        {activePack.note}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="block text-[10px] font-medium tracking-[0.14em] uppercase text-[#fff5e6]/60">
                        Total
                      </span>
                      <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        {activePack.priceFormatted}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Single Sleek Lime-Green Action Pill (Only CTA on the Page) */}
                <div className="mt-5 flex flex-col gap-2.5">
                  <motion.button
                    type="button"
                    onClick={() => setOrderConfirmed(true)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#d8f781] px-7 py-3.5 text-sm font-semibold tracking-tight text-[#1b2603] shadow-[0_14px_36px_-6px_rgba(216,247,129,0.5)] hover:bg-[#e6fc9f] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>
                      {orderConfirmed ? "Added to Order" : "Order Popsic"}
                    </span>
                    <span aria-hidden="true" className="text-base leading-none">
                      {orderConfirmed ? "✓" : "→"}
                    </span>
                  </motion.button>

                  <AnimatePresence>
                    {orderConfirmed && (
                      <motion.p
                        initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.3, ease: APPLE_EASE }}
                        className="text-center text-xs text-[#d8f781] font-medium"
                      >
                        {activePack.label} ({activePack.priceFormatted}) queued
                        for chilled dispatch.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Minimalist Single-Line Footer */}
      <footer className="mx-auto mt-16 sm:mt-20 max-w-5xl border-t border-white/15 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#fff5e6]/70">
        <span className="font-medium tracking-tight text-white/90">
          Popsic. Sparkling Mango Soda
        </span>
        <span>355 ml · Real Alphonso Essence · Crafted for pure chill</span>
      </footer>
    </section>
  );
}
