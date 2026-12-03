"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { APPLE_EASE } from "@/lib/motion";

const TOTAL_FRAMES = 180;
const FRAME_BASE_PATH = "/images/hero%20section/ezgif-frame-";

function getFrameUrl(index: number): string {
  const padded = String(index + 1).padStart(3, "0");
  return `${FRAME_BASE_PATH}${padded}.png`;
}

interface HeroFeatureBeat {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  badge: string;
  align: "left" | "right";
  inputRange: [number, number, number, number];
}

const FEATURE_BEATS: HeroFeatureBeat[] = [
  {
    id: "alphonso",
    eyebrow: "01 · Alphonso Essence",
    title: "Pure sun-ripened mango.",
    description:
      "Cold-extracted Ratnagiri Alphonso notes with zero artificial syrups.",
    badge: "Real Fruit Lift",
    align: "left",
    inputRange: [0.22, 0.3, 0.43, 0.51],
  },
  {
    id: "carbonation",
    eyebrow: "02 · Micro-Carbonation",
    title: "Champagne-fine fizz.",
    description:
      "Tightly calibrated micro-bubbles engineered for a crisp, clean finish.",
    badge: "4.2 Vol CO₂",
    align: "right",
    inputRange: [0.47, 0.55, 0.68, 0.76],
  },
  {
    id: "chilled",
    eyebrow: "03 · Chilled Geometry",
    title: "Built to stay ice-cold.",
    description:
      "Low sugar, zero guilt, sealed inside a brushed 355ml aluminum shell.",
    badge: "355 ml · Pure Chill",
    align: "left",
    inputRange: [0.72, 0.8, 0.93, 1.0],
  },
];

interface ScrollBeatOverlayProps {
  beat: HeroFeatureBeat;
  progress: MotionValue<number>;
}

/**
 * Scroll-choreographed glassmorphic feature overlay layered cleanly beside the
 * centered Popsic can splash sequence.
 */
function ScrollBeatOverlay({ beat, progress }: ScrollBeatOverlayProps) {
  const [enterStart, peakStart, peakEnd, exitEnd] = beat.inputRange;

  const opacity = useTransform(
    progress,
    [enterStart, peakStart, peakEnd, exitEnd],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    progress,
    [enterStart, peakStart, peakEnd, exitEnd],
    [48, 0, -10, -44]
  );
  const scale = useTransform(
    progress,
    [enterStart, peakStart, peakEnd, exitEnd],
    [0.94, 1, 1, 0.96]
  );
  const filter = useTransform(
    progress,
    [enterStart, peakStart, peakEnd, exitEnd],
    ["blur(10px)", "blur(0px)", "blur(0px)", "blur(8px)"]
  );

  const alignmentClasses =
    beat.align === "left"
      ? "left-5 right-5 bottom-8 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-12 lg:left-20 md:right-auto"
      : "left-5 right-5 bottom-8 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-12 lg:right-20 md:left-auto";

  return (
    <motion.div
      style={{ opacity, y, scale, filter }}
      className={`pointer-events-none absolute z-20 max-w-xs will-change-transform ${alignmentClasses}`}
    >
      <div className="relative rounded-[24px] p-5 sm:p-6 backdrop-blur-2xl bg-black/20 border border-white/20 lime-specular overflow-hidden">
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#d8f781]/75 to-transparent" />

        <div className="flex items-center justify-between gap-2.5">
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#d8f781]">
            {beat.eyebrow}
          </span>
          <span className="rounded-full bg-white/10 border border-[#d8f781]/35 px-2.5 py-0.5 text-[9px] font-medium tracking-[0.14em] uppercase text-[#fff5e6]">
            {beat.badge}
          </span>
        </div>

        <h2 className="mt-3 text-lg sm:text-xl font-semibold tracking-tight leading-snug text-white">
          {beat.title}
        </h2>

        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#fff5e6]/85">
          {beat.description}
        </p>
      </div>
    </motion.div>
  );
}

/**
 * Chapter 1: 320vh Sticky / Scroll-Linked Image-Sequence Hero.
 * Scrubs all 180 frames under `public/images/hero section/` on a high-DPI canvas
 * while choreographing scroll-driven headline and feature beats on top.
 * Zero buttons, zero CTAs, zero navbar clutter.
 */
export function HeroStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array(TOTAL_FRAMES).fill(null)
  );
  const currentFrameRef = useRef<number>(0);

  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.0005,
  });

  // Opening title & subtitle parallax + blur exit (0% -> 26%)
  const introOpacity = useTransform(smoothProgress, [0, 0.16, 0.26], [1, 0.9, 0]);
  const introY = useTransform(smoothProgress, [0, 0.26], [0, -64]);
  const introScale = useTransform(smoothProgress, [0, 0.26], [1, 0.94]);
  const introBlur = useTransform(
    smoothProgress,
    [0, 0.14, 0.26],
    ["blur(0px)", "blur(0px)", "blur(10px)"]
  );

  // Subtle scroll micro-cue fades out immediately as user starts scrolling
  const cueOpacity = useTransform(smoothProgress, [0, 0.06], [0.85, 0]);

  // Subtle canvas zoom breathing across the splash sequence
  const canvasScale = useTransform(smoothProgress, [0, 0.55, 1], [1.05, 1.08, 1.05]);

  // Scroll hairline indicator width
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  const drawFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const frames = framesRef.current;
    let img = frames[targetIndex];

    // If the exact frame is still downloading, use the closest loaded frame
    if (!img || !img.complete || img.naturalWidth === 0) {
      let bestDist = Infinity;
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        const candidate = frames[i];
        if (candidate && candidate.complete && candidate.naturalWidth > 0) {
          const dist = Math.abs(i - targetIndex);
          if (dist < bestDist) {
            bestDist = dist;
            img = candidate;
          }
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Cover-fit geometry so the 16:9 sequence fills the viewport cleanly
    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const dx = (cw - drawW) / 2;
    const dy = (ch - drawH) / 2;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }, []);

  // Sync canvas dimensions with viewport and devicePixelRatio
  useEffect(() => {
    const syncCanvasSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      drawFrame(currentFrameRef.current);
    };

    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize);
    return () => window.removeEventListener("resize", syncCanvasSize);
  }, [drawFrame]);

  // Progressive frame preloader: frame 0 first, keyframes next, then remaining frames
  useEffect(() => {
    let cancelled = false;

    const loadSingleFrame = (index: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled || framesRef.current[index]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (cancelled) return;
          framesRef.current[index] = img;
          if (index === 0) {
            setFirstFrameReady(true);
          }
          if (index === currentFrameRef.current || index === 0) {
            drawFrame(currentFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameUrl(index);
      });

    const runPreload = async () => {
      await loadSingleFrame(0);

      // Load every 6th frame first for immediate responsive coarse scrubbing
      const keyframeIndices: number[] = [];
      const remainingIndices: number[] = [];
      for (let i = 1; i < TOTAL_FRAMES; i++) {
        if (i % 6 === 0) keyframeIndices.push(i);
        else remainingIndices.push(i);
      }

      const loadInBatches = async (indices: number[], batchSize: number) => {
        for (let i = 0; i < indices.length; i += batchSize) {
          if (cancelled) return;
          await Promise.all(
            indices.slice(i, i + batchSize).map((idx) => loadSingleFrame(idx))
          );
        }
      };

      await loadInBatches(keyframeIndices, 8);
      await loadInBatches(remainingIndices, 10);
    };

    runPreload();
    return () => {
      cancelled = true;
    };
  }, [drawFrame]);

  // Scrub target frame index on scroll progress updates
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const nextIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.round(latest * (TOTAL_FRAMES - 1)))
    );
    if (nextIndex !== currentFrameRef.current) {
      currentFrameRef.current = nextIndex;
      drawFrame(nextIndex);
    }
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Popsic scroll-driven product sequence"
      className="relative h-[320vh] w-full"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Scroll-scrubbed 180-frame Canvas Stage */}
        <motion.div
          id="hero-product-stage"
          style={{ scale: canvasScale }}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          {/* Instant frame-0 fallback while canvas initializes */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getFrameUrl(0)}
            alt="Popsic Sparkling Mango chilled aluminum can"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              firstFrameReady ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          />

          <canvas
            ref={canvasRef}
            aria-label="Interactive 3D scroll animation of the Popsic Sparkling Mango can opening and splashing"
            className="h-full w-full block"
          />
        </motion.div>

        {/* Seamless studio vignette & bottom #f0880a dissolve into Chapter 2 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(88%_82%_at_50%_46%,transparent_42%,rgba(201,109,0,0.45)_88%,rgba(240,136,10,0.85)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent via-[#f0880a]/70 to-[#f0880a]"
        />

        {/* Subtle top scroll-progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScaleX }}
          className="pointer-events-none absolute top-0 left-0 right-0 z-30 h-[2px] origin-left bg-[#d8f781]/80"
        />

        {/* Beat 0: Opening Minimalist Display Typography (0% -> 26%) */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.95, ease: APPLE_EASE }}
          style={{
            opacity: introOpacity,
            y: introY,
            scale: introScale,
            filter: introBlur,
          }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-6 py-10 sm:px-12 sm:py-14 md:flex-row md:items-center md:justify-between will-change-transform"
        >
          {/* Left Hero Title */}
          <div className="max-w-sm drop-shadow-[0_10px_34px_rgba(92,38,0,0.45)]">
            <span className="inline-flex items-center gap-2 rounded-full bg-black/15 backdrop-blur-xl border border-[#d8f781]/40 px-3 py-1 text-[10px] font-medium tracking-[0.2em] uppercase text-[#d8f781]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d8f781]" />
              355 ml · Sparkling Mango
            </span>

            <h1 className="mt-3.5 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[0.96] text-white">
              Popsic.
            </h1>

            <p className="mt-2.5 text-base sm:text-lg md:text-xl font-medium tracking-tight text-[#fff5e6]">
              Sparkling Mango.{" "}
              <span className="text-[#d8f781]">Reimagined.</span>
            </p>
          </div>

          {/* Right Minimalist Hardware Spec Whisper (Desktop) / Bottom Hint */}
          <div className="md:max-w-xs md:text-right drop-shadow-[0_8px_28px_rgba(92,38,0,0.45)]">
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase text-[#fff5e6]/80">
              Alphonso · Micro-Fizz · Chilled
            </p>
            <motion.p
              style={{ opacity: cueOpacity }}
              className="mt-1.5 text-[11px] tracking-[0.16em] uppercase text-[#d8f781]"
            >
              Scroll to uncap ↓
            </motion.p>
          </div>
        </motion.div>

        {/* Beats 1-3: Scroll-Choreographed Feature Cards on Top of the Sequence */}
        {FEATURE_BEATS.map((beat) => (
          <ScrollBeatOverlay
            key={beat.id}
            beat={beat}
            progress={smoothProgress}
          />
        ))}
      </div>
    </section>
  );
}
