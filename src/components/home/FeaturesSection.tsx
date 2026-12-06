"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FEATURES_STRIP } from "./data";
import { fadeUp, SECTION_VIEWPORT, staggerGroup } from "./motion";
import { SectionShell } from "./SectionPrimitives";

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
          {FEATURES_STRIP.map((feature) => (
            <motion.div
              key={feature.id}
              variants={fadeUp}
              className="flex items-center justify-start gap-3.5 md:justify-center"
            >
              <Image
                src={feature.icon}
                alt={feature.label}
                width={40}
                height={40}
                className="size-9 shrink-0 object-contain sm:size-10"
              />
              <div>
                <p className="text-[13px] font-semibold tracking-[-0.01em] text-[#111827] sm:text-[14px]">
                  {feature.label}
                </p>
                <p className="text-[11px] text-[#6B7280]">
                  {feature.sublabel}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </SectionShell>
    </section>
  );
}
