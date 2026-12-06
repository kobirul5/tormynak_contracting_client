"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { PROCESS_STEPS } from "./data";
import {
  EASE_ARCHITECTURAL,
  fadeUp,
  imageReveal,
  SECTION_VIEWPORT,
  staggerGroup,
} from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

export default function ProcessSection() {
  return (
    <section id="process" className="bg-[#F1F1F1] py-14 sm:py-16 lg:py-20">
      <SectionShell>
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[0.45fr_0.55fr] md:gap-10 lg:gap-14">
          <motion.div
            className="relative aspect-[6/7] w-full overflow-hidden rounded-[4px] bg-[#E5E7EB]"
            variants={imageReveal}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
          >
            <Image
              src="/images/process-closet.jpg"
              alt="Modern white sliding-door closet showing organized hanging rods and drawers"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-center"
            />
          </motion.div>

          <div>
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
                className="max-w-[390px] text-[26px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#1A1A1A] sm:text-[32px] lg:text-[38px]"
              >
                Transforming Your Space With Expert Guidance
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-3.5 max-w-[460px] text-[13px] leading-[1.6] text-[#6B7280] sm:text-[13.5px]"
              >
                From initial laser measurements to spotless installation, our
                four-step workflow keeps every project predictable and seamless.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="my-6 border-t border-[#DCDCDC]"
                aria-hidden="true"
              />
            </motion.div>

            <div className="space-y-5">
              {PROCESS_STEPS.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className="flex items-start gap-3.5"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#D4D8DD] bg-white text-[11px] font-medium text-[#4B5563]">
                    {step.number}
                  </span>
                  <div className="pt-0.5">
                    <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[#1A1A1A] sm:text-[15px]">
                      {step.title}
                    </h3>
                    <p className="mt-1 max-w-[520px] text-[12.5px] leading-[1.55] text-[#6B7280] sm:text-[13px]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>
    </section>
  );
}
