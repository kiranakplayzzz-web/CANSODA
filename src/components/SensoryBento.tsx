"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  APPLE_EASE,
  APPLE_VIEWPORT,
  headlineRevealVariants,
  unblurRevealVariants,
} from "@/lib/motion";

interface BentoFeature {
  number: string;
  title: string;
  description: string;
  tag: string;
  metric: string;
  imageSrc: string;
  imageAlt: string;
  spanClass: string;
  column: "left" | "right";
  delay: number;
  blendWarmAmber?: boolean;
}

const FEATURES: BentoFeature[] = [
  {
    number: "01",
    title: "Real Alphonso Mango Essence",
    description: "Zero artificial syrups, pure crisp fruit notes.",
    tag: "Cold-Extracted",
    metric: "Pure Ratnagiri Press",
    imageSrc: "/images/features/alphonso-mango.jpg",
    imageAlt: "Fresh halved Alphonso mango with sparkling droplets and mint",
    spanClass: "md:col-span-7",
    column: "left",
    delay: 0,
  },
  {
    number: "02",
    title: "Micro-Carbonation",
    description:
      "Finer, champagne-like bubbles engineered for a cleaner finish.",
    tag: "Effervescence",
    metric: "4.2 Vol CO₂",
    imageSrc: "/images/features/micro-carbonation.jpg",
    imageAlt: "Macro swirling champagne-like micro-carbonation bubbles",
    spanClass: "md:col-span-5 md:translate-y-8",
    column: "right",
    delay: 0.08,
    blendWarmAmber: true,
  },
  {
    number: "03",
    title: "Chilled Aluminum Geometry",
    description:
      "Tall 355ml sleek cylindrical can designed to hold temperature longer.",
    tag: "Thermal Shell",
    metric: "355 ml · Frosted Rim",
    imageSrc: "/images/features/chilled-aluminum.jpg",
    imageAlt: "Frost-kissed brushed lime-green 355ml aluminum can macro",
    spanClass: "md:col-span-5",
    column: "left",
    delay: 0.12,
  },
  {
    number: "04",
    title: "Clean Refreshment",
    description: "Low sugar, zero guilt, pure sparkling energy.",
    tag: "Pure Lift",
    metric: "Crisp Citrus Finish",
    imageSrc: "/images/features/clean-refreshment.jpg",
    imageAlt:
      "Golden sparkling mango splash with ice cubes and fresh lime zest ribbons",
    spanClass: "md:col-span-7 md:translate-y-8",
    column: "right",
    delay: 0.16,
  },
];

interface BentoPhotoCardProps {
  feature: BentoFeature;
  columnParallax: MotionValue<number>;
  imageParallax: MotionValue<number>;
}

/**
 * Dynamic full-bleed studio photography Bento card with internal lens parallax,
 * warm studio edge integration, and specular lime-green highlights.
 */
function BentoPhotoCard({
  feature,
  columnParallax,
  imageParallax,
}: BentoPhotoCardProps) {
  return (
    <motion.div
      style={{ y: columnParallax }}
      className={`${feature.spanClass} will-change-transform`}
    >
      <motion.article
        custom={feature.delay}
        variants={unblurRevealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={APPLE_VIEWPORT}
        whileHover={{
          y: -6,
          transition: { duration: 0.45, ease: APPLE_EASE },
        }}
        className="group relative h-[340px] sm:h-[390px] lg:h-[420px] w-full rounded-[28px] overflow-hidden border border-white/20 hover:border-[#d8f781]/60 bg-[#3a1900]/75 backdrop-blur-2xl lime-specular transition-colors duration-500 will-change-transform"
      >
        {/* Full-bleed Studio Photo with scroll-linked internal depth */}
        <motion.div
          style={{ y: imageParallax }}
          className="absolute -inset-6 will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={feature.imageSrc}
            alt={feature.imageAlt}
            className={`h-full w-full object-cover scale-[1.06] group-hover:scale-[1.11] transition-transform duration-700 ease-apple ${
              feature.blendWarmAmber
                ? "mix-blend-screen opacity-95 contrast-125"
                : ""
            }`}
          />
        </motion.div>

        {/* Warm amber undertone specifically for the dark macro bubbles layer */}
        {feature.blendWarmAmber && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_85%_at_50%_40%,rgba(255,158,34,0.38)_0%,rgba(148,66,0,0.58)_62%,rgba(46,18,0,0.85)_100%)] mix-blend-color"
          />
        )}

        {/* Studio contrast scrims for crisp compact typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#160800]/95 via-[#160800]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-black/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(95%_95%_at_50%_50%,transparent_55%,rgba(240,136,10,0.28)_100%)]"
        />

        {/* Top specular lime hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#d8f781]/75 to-transparent opacity-65 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* Card Content Overlay */}
        <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-7">
          {/* Top Telemetry Pills */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/30 backdrop-blur-xl border border-white/15 px-3 py-1">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#d8f781]">
                {feature.number}
              </span>
              <span className="h-2.5 w-px bg-white/20" />
              <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#fff5e6]/90">
                {feature.tag}
              </span>
            </div>

            <span className="rounded-full bg-black/30 backdrop-blur-xl border border-[#d8f781]/40 px-3 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[#d8f781] whitespace-nowrap">
              {feature.metric}
            </span>
          </div>

          {/* Bottom Editorial Caption */}
          <div className="max-w-md drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            <h3 className="text-lg sm:text-xl font-semibold tracking-tight leading-snug text-white">
              {feature.title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#fff5e6]/85">
              {feature.description}
            </p>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

/**
 * Chapter 2: Dynamic Photographic Sensory Bento Showcase.
 * Combines full-bleed studio photography, AI macro imagery, dual-column scroll
 * parallax, and compact editorial typography on the seamless #f0880a canvas.
 */
export function SensoryBento() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.0005,
  });

  const leftColumnY = useTransform(smoothProgress, [0, 1], [18, -18]);
  const rightColumnY = useTransform(smoothProgress, [0, 1], [44, -44]);
  const imageParallax = useTransform(smoothProgress, [0, 1], [-16, 16]);

  return (
    <section
      ref={sectionRef}
      aria-label="Sensory product architecture"
      className="relative z-20 w-full py-20 sm:py-28 px-6 sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Compact Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-xl">
            <motion.span
              variants={headlineRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={APPLE_VIEWPORT}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl border border-[#d8f781]/35 px-3.5 py-1 text-[10px] font-medium tracking-[0.2em] uppercase text-[#d8f781]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#d8f781]" />
              Sensory Architecture
            </motion.span>

            <motion.h2
              variants={headlineRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={APPLE_VIEWPORT}
              className="mt-4 text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.06] text-white"
            >
              Crafted like hardware.{" "}
              <span className="text-[#fff5e6]/85">Poured like sunlight.</span>
            </motion.h2>
          </div>

          <motion.p
            variants={headlineRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={APPLE_VIEWPORT}
            className="max-w-xs text-xs sm:text-sm leading-relaxed text-[#fff5e6]/80"
          >
            Four calibrated layers—from Ratnagiri Alphonso puree and fine
            carbonation to a chilled 355ml brushed aluminum shell.
          </motion.p>
        </div>

        {/* Asymmetrical 12-Column Dynamic Photographic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 pb-8">
          {FEATURES.map((feature) => (
            <BentoPhotoCard
              key={feature.number}
              feature={feature}
              columnParallax={
                feature.column === "left" ? leftColumnY : rightColumnY
              }
              imageParallax={imageParallax}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
