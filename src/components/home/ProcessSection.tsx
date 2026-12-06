"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { PROCESS_STEPS } from "./data";
import { fadeUp, imageReveal, SECTION_VIEWPORT, staggerGroup } from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

export default function ProcessSection() {
  return (
    <section id="process" className="bg-[#F3F4F6] py-16 sm:py-20 lg:py-24">
      <SectionShell>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <motion.div
            className="relative aspect-[4/4.8] overflow-hidden bg-[#E5E7EB]"
            variants={imageReveal}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
          >
            <Image
              src="/images/process-closet.jpg"
              alt="Modern white sliding-door closet showing organized hanging rods and drawers"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            variants={staggerGroup(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
          >
            <motion.div variants={fadeUp}>
              <Eyebrow label="How It Works" />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="max-w-[440px] text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-[#111827] sm:text-[36px] lg:text-[40px]"
            >
              Transforming Your Space With Expert Guidance
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-[480px] text-[13px] leading-[1.65] text-[#6B7280] sm:text-[14px]"
            >
              From initial laser measurements to spotless installation, our
              four-step workflow keeps every project predictable and seamless.
            </motion.p>

            <motion.div
              className="mt-8 space-y-5 border-t border-[#D1D5DB] pt-7 sm:mt-10 sm:space-y-6"
              variants={staggerGroup(0.1, 0.12)}
            >
              {PROCESS_STEPS.map((step) => (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className="flex items-start gap-4"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#1F4A73]/25 bg-white text-[11px] font-semibold text-[#1F4A73]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[#111827]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#6B7280]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </SectionShell>
    </section>
  );
}
