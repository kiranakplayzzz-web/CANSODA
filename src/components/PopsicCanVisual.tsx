"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface PopsicCanVisualProps {
  /** Normalized scroll progress (0 to 1) driving specular sheen, tilt, and depth */
  progress: MotionValue<number>;
}

const CONDENSATION_DROPS = [
  { top: "24%", left: "22%", size: 5, opacity: 0.65 },
  { top: "31%", left: "74%", size: 4, opacity: 0.5 },
  { top: "43%", left: "18%", size: 6, opacity: 0.55 },
  { top: "52%", left: "81%", size: 3.5, opacity: 0.6 },
  { top: "64%", left: "26%", size: 4.5, opacity: 0.45 },
  { top: "71%", left: "71%", size: 5.5, opacity: 0.55 },
  { top: "79%", left: "34%", size: 3, opacity: 0.5 },
  { top: "38%", left: "63%", size: 3, opacity: 0.45 },
];

/**
 * Studio-lit fallback visual of the sleek 355ml lime-green (#d8f781) Popsic can.
 * Reacts smoothly to scroll progress with GPU-accelerated rotation, scale, and
 * migrating studio specular highlights until popsic-rotation.mp4 is dropped in.
 */
export function PopsicCanVisual({ progress }: PopsicCanVisualProps) {
  const canScale = useTransform(progress, [0, 0.45, 1], [0.94, 1.08, 1.0]);
  const canRotateZ = useTransform(progress, [0, 0.5, 1], [-6, 0, 5]);
  const canRotateY = useTransform(progress, [0, 0.5, 1], [-18, 0, 18]);
  const canY = useTransform(progress, [0, 0.5, 1], [16, -6, -24]);
  const sheenX = useTransform(progress, [0, 1], ["-28%", "34%"]);
  const labelShiftX = useTransform(progress, [0, 0.5, 1], [-14, 0, 14]);
  const shadowScale = useTransform(progress, [0, 0.5, 1], [0.85, 1.05, 0.92]);

  return (
    <div className="relative flex flex-col items-center justify-center select-none pointer-events-none">
      {/* Warm amber radial studio halo behind the can */}
      <motion.div
        style={{ scale: canScale }}
        className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(255,158,34,0.85)_0%,rgba(216,247,129,0.22)_40%,rgba(240,136,10,0)_72%)] blur-2xl will-change-transform"
      />

      {/* Floating glassmorphic studio stage ring */}
      <motion.div
        style={{ scale: shadowScale }}
        className="absolute w-[250px] h-[250px] sm:w-[310px] sm:h-[310px] rounded-full bg-white/10 backdrop-blur-xl border border-[#d8f781]/25 lime-specular will-change-transform"
      />

      {/* 3D Can Chassis */}
      <motion.div
        style={{
          scale: canScale,
          rotateZ: canRotateZ,
          rotateY: canRotateY,
          y: canY,
          transformPerspective: 1100,
        }}
        className="relative z-10 w-[144px] sm:w-[168px] md:w-[182px] aspect-[182/430] will-change-transform"
      >
        {/* Top metallic rim & pull-tab crown */}
        <div className="mx-auto w-[86%] h-[10px] rounded-t-[10px] bg-gradient-to-r from-[#a6a9ad] via-[#f5f6f7] to-[#8d9196] shadow-[inset_0_2px_3px_rgba(255,255,255,0.9),0_-2px_8px_rgba(255,255,255,0.25)] border-t border-white/80" />
        {/* Beveled silver neck */}
        <div
          className="mx-auto w-[96%] h-[18px] bg-gradient-to-r from-[#8f9499] via-[#eef0f2] to-[#7c8085] border-b border-black/15"
          style={{
            clipPath: "polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)",
          }}
        />

        {/* Sleek cylindrical lime-green body */}
        <div className="relative w-full h-[calc(100%-40px)] rounded-b-[20px] rounded-t-[4px] overflow-hidden can-metal-sheen shadow-[0_28px_60px_-10px_rgba(120,52,0,0.65),inset_0_2px_6px_rgba(255,255,255,0.55),inset_0_-12px_20px_rgba(88,118,12,0.45)] border-x border-[#efffbe]/45">
          {/* Warm orange studio bounce light along left & right aluminum curves */}
          <div className="absolute inset-y-0 left-0 w-[18%] bg-gradient-to-r from-[#f0880a]/45 via-[#ff9e22]/15 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-[18%] bg-gradient-to-l from-[#c96d00]/50 via-[#ff9e22]/15 to-transparent" />

          {/* Moving vertical specular light band synced to scroll */}
          <motion.div
            style={{ x: sheenX }}
            className="absolute inset-y-0 left-[22%] w-[26%] bg-gradient-to-r from-transparent via-white/55 to-transparent blur-[2px] will-change-transform"
          />

          {/* Subtle embossed geometric ring */}
          <div className="absolute inset-x-0 top-6 h-px bg-white/35" />

          {/* Minimalist label artwork */}
          <motion.div
            style={{ x: labelShiftX }}
            className="relative z-10 h-full flex flex-col items-center justify-between py-7 px-3 text-[#1d2804] will-change-transform"
          >
            <div className="flex flex-col items-center gap-1">
              <span className="text-[8px] sm:text-[9px] font-semibold tracking-[0.28em] uppercase text-[#263506]/75">
                Alphonso
              </span>
              <span className="h-1 w-1 rounded-full bg-[#f0880a]" />
            </div>

            {/* Iconic vertical-to-center minimalist brand mark */}
            <div className="flex flex-col items-center">
              <span className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.055em] leading-none text-[#162002]">
                Popsic.
              </span>
              <span className="mt-2 text-[8px] sm:text-[9px] font-semibold tracking-[0.26em] uppercase text-[#2a3b06]/80">
                Sparkling Mango
              </span>
              <div className="mt-3 w-8 h-[2px] rounded-full bg-[#f0880a]/80" />
            </div>

            {/* Bottom capacity stamp */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-[8px] sm:text-[9px] font-medium tracking-[0.22em] uppercase text-[#263506]/70">
                355 ml · Chilled
              </span>
            </div>
          </motion.div>

          {/* Chilled condensation micro-droplets */}
          {CONDENSATION_DROPS.map((drop, index) => (
            <span
              key={index}
              style={{
                top: drop.top,
                left: drop.left,
                width: `${drop.size}px`,
                height: `${drop.size}px`,
                opacity: drop.opacity,
              }}
              className="absolute rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,rgba(255,255,255,0.45)_45%,rgba(28,45,0,0.22)_100%)] shadow-[0_1px_2px_rgba(0,0,0,0.18)]"
            />
          ))}
        </div>

        {/* Tapered aluminum bottom base */}
        <div
          className="mx-auto w-[92%] h-[12px] bg-gradient-to-r from-[#767a7e] via-[#dcdedf] to-[#686b70] rounded-b-[14px] shadow-[0_6px_14px_rgba(90,40,0,0.45)]"
          style={{
            clipPath: "polygon(0% 0%, 100% 0%, 92% 100%, 8% 100%)",
          }}
        />
      </motion.div>

      {/* Soft grounded studio reflection */}
      <motion.div
        style={{ scale: shadowScale }}
        className="mt-5 w-[130px] sm:w-[160px] h-[18px] rounded-full bg-[#5e2900]/45 blur-md will-change-transform"
      />
    </div>
  );
}
