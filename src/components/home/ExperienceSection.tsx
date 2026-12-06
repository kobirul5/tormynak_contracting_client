"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { EXPERIENCE_PRESETS } from "./data";
import {
  EASE_ARCHITECTURAL,
  fadeUp,
  imageReveal,
  SECTION_VIEWPORT,
  staggerGroup,
} from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

export default function ExperienceSection() {
  const [activePreset, setActivePreset] = useState(EXPERIENCE_PRESETS[0]);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <SectionShell>
        <motion.div
          className="mb-10 grid grid-cols-1 items-end gap-6 lg:mb-12 lg:grid-cols-[1fr_1fr]"
          variants={staggerGroup(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
        >
          <div>
            <motion.div variants={fadeUp}>
              <Eyebrow label="Design Your Space" />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="max-w-[440px] text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-[#111827] sm:text-[36px] lg:text-[40px]"
            >
              Create A Space That Reflects Your Style
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            className="max-w-[480px] text-[13px] leading-[1.65] text-[#6B7280] sm:text-[14px] lg:ml-auto"
          >
            Select finishes, warm LED lighting tones, and modular accessory
            inserts that match your home’s architecture—every drawer pull and
            shelf spacing is customized to your wardrobe.
          </motion.p>
        </motion.div>

        <motion.div
          className="relative aspect-[16/9] overflow-hidden bg-[#1F2937] sm:aspect-[16/8.5]"
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
        >
          <Image
            src="/images/experience-closet.jpg"
            alt="Illuminated honey oak custom wardrobe with open bi-fold louvered doors"
            fill
            sizes="(min-width: 1320px) 1224px, 94vw"
            className="object-cover"
          />

          {/* Interactive vertical finish swatch pill on the left */}
          <div
            className="absolute left-4 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-2.5 rounded-full bg-black/50 px-2 py-3 backdrop-blur-md sm:left-6 sm:gap-3 sm:px-2.5 sm:py-4"
            role="group"
            aria-label="Material finish presets"
          >
            {EXPERIENCE_PRESETS.map((preset) => {
              const isSelected = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setActivePreset(preset)}
                  aria-label={preset.label}
                  aria-pressed={isSelected}
                  className={`size-5 rounded-full border-2 transition-transform sm:size-6 ${
                    isSelected
                      ? "scale-115 border-white shadow-[0_0_0_2px_rgba(31,74,115,0.85)]"
                      : "border-white/40 hover:scale-105 hover:border-white/80"
                  }`}
                  style={{ backgroundColor: preset.swatch }}
                />
              );
            })}
          </div>

          {/* Interactive hotspot marker on the closet */}
          {EXPERIENCE_PRESETS.map((preset) => {
            const isSelected = preset.id === activePreset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setActivePreset(preset)}
                aria-label={`Inspect ${preset.label}`}
                style={{ top: preset.dotTop, left: preset.dotLeft }}
                className={`absolute z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all sm:flex ${
                  isSelected
                    ? "size-8 bg-white text-[#1F4A73] shadow-lg ring-4 ring-white/30"
                    : "size-5 bg-white/75 text-[#111827] hover:scale-110 hover:bg-white"
                }`}
              >
                <span className="size-2 rounded-full bg-current" />
              </button>
            );
          })}

          {/* Active finish callout card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePreset.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
              className="absolute bottom-4 right-4 z-20 max-w-[280px] rounded-[4px] bg-white/95 p-3.5 shadow-lg backdrop-blur-md sm:bottom-6 sm:right-6 sm:p-4"
            >
              <div className="mb-1 flex items-center gap-2">
                <span
                  className="size-3 rounded-full border border-black/15"
                  style={{ backgroundColor: activePreset.swatch }}
                  aria-hidden="true"
                />
                <p className="text-[12px] font-semibold text-[#111827]">
                  {activePreset.label}
                </p>
              </div>
              <p className="text-[11px] leading-[1.5] text-[#4B5563]">
                {activePreset.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </SectionShell>
    </section>
  );
}
