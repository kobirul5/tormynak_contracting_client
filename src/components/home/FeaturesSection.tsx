"use client";

import { motion } from "motion/react";
import { Clock3, LayoutGrid, ShieldCheck, Sparkles } from "lucide-react";
import { FEATURES_STRIP, type FeatureHighlight } from "./data";
import { fadeUp, SECTION_VIEWPORT, staggerGroup } from "./motion";
import { SectionShell } from "./SectionPrimitives";

const ICON_MAP: Record<FeatureHighlight["icon"], typeof LayoutGrid> = {
  layout: LayoutGrid,
  shield: ShieldCheck,
  sparkles: Sparkles,
  clock: Clock3,
};

export default function FeaturesSection() {
  return (
    <section className="border-b border-[#E5E7EB] bg-white py-6 sm:py-8">
      <SectionShell>
        <motion.div
          className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-4"
          variants={staggerGroup(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
        >
          {FEATURES_STRIP.map((feature) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <motion.div
                key={feature.id}
                variants={fadeUp}
                className="flex items-center justify-start gap-3.5 md:justify-center"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-[#F3F4F6] text-[#1F4A73]">
                  <Icon className="size-5 stroke-[1.6]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold tracking-[-0.01em] text-[#111827] sm:text-[14px]">
                    {feature.label}
                  </p>
                  <p className="text-[11px] text-[#6B7280]">{feature.sublabel}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </SectionShell>
    </section>
  );
}
