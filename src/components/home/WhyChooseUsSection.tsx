"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { WHY_CHOOSE_ITEMS } from "./data";
import {
  EASE_ARCHITECTURAL,
  fadeUp,
  SECTION_VIEWPORT,
  staggerGroup,
} from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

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
          className="absolute inset-0 bg-black/55"
          aria-hidden="true"
        />
      </motion.div>

      <SectionShell className="relative z-10">
        <motion.div
          className="mx-auto mb-12 max-w-[460px] text-center sm:mb-14"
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
            The Reasons Homeowners Prefer Our Work
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          variants={staggerGroup(0.09)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
        >
          {WHY_CHOOSE_ITEMS.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              className="flex min-h-[220px] flex-col justify-between bg-[#F4F5F7] p-6 transition-transform duration-300 hover:-translate-y-1 sm:min-h-[250px] sm:p-7"
            >
              <Image
                src={item.icon}
                alt=""
                width={32}
                height={32}
                className="size-8 shrink-0 object-contain"
              />

              <div className="mt-10">
                <h3 className="text-[16px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[12px] leading-[1.6] text-[#6B7280] sm:text-[13px]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </SectionShell>
    </section>
  );
}
