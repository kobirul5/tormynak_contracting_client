"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Award, Layers, Lightbulb, Ruler } from "lucide-react";
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from "./data";
import {
  EASE_ARCHITECTURAL,
  fadeUp,
  SECTION_VIEWPORT,
  staggerGroup,
} from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

const ICON_MAP: Record<WhyChooseItem["icon"], typeof Ruler> = {
  ruler: Ruler,
  layers: Layers,
  lightbulb: Lightbulb,
  award: Award,
};

export default function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden bg-[#14171c] py-20 sm:py-24 lg:py-28">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.05, opacity: 0.7 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={SECTION_VIEWPORT}
        transition={{ duration: 1, ease: EASE_ARCHITECTURAL }}
      >
        <Image
          src="/images/why-choose-bg.jpg"
          alt="Custom walk-in closet corridor with floor-to-ceiling architectural shelving"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-black/62"
          aria-hidden="true"
        />
      </motion.div>

      <SectionShell className="relative z-10">
        <motion.div
          className="mx-auto mb-12 max-w-[540px] text-center sm:mb-14"
          variants={staggerGroup(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
        >
          <motion.div variants={fadeUp}>
            <Eyebrow label="Why Choose Us" light />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[40px]"
          >
            The Difference In Every Detail At Work
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          variants={staggerGroup(0.09)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
        >
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="flex min-h-[220px] flex-col justify-between bg-[#F4F5F7] p-6 transition-transform duration-300 hover:-translate-y-1 sm:min-h-[250px] sm:p-7"
              >
                <span className="grid size-9 place-items-center rounded-[3px] bg-white text-[#1F4A73] shadow-xs">
                  <Icon className="size-4.5 stroke-[1.75]" aria-hidden="true" />
                </span>

                <div className="mt-10">
                  <h3 className="text-[16px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[12px] leading-[1.6] text-[#6B7280] sm:text-[13px]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </SectionShell>
    </section>
  );
}
