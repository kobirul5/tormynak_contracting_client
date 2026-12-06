"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "./data";
import {
  EASE_ARCHITECTURAL,
  fadeUp,
  SECTION_VIEWPORT,
  staggerGroup,
} from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];

  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setIndex((prev) => (prev + 1) % total);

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
              <Eyebrow label="Testimonials" />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="max-w-[440px] text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-[#111827] sm:text-[36px] lg:text-[40px]"
            >
              What Our Clients Say About Their Experience
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            className="max-w-[420px] text-[13px] leading-[1.65] text-[#6B7280] sm:text-[14px] lg:ml-auto"
          >
            Real stories from homeowners and interior designers who partnered
            with Tormynak for custom built-in storage.
          </motion.p>
        </motion.div>

        <motion.div
          className="bg-[#F3F4F6] p-6 sm:p-8 lg:p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.65, ease: EASE_ARCHITECTURAL }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
              className="grid grid-cols-1 items-center gap-8 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] lg:gap-12"
            >
              <div className="relative aspect-[4/3.6] overflow-hidden bg-[#E5E7EB]">
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  sizes="(min-width: 768px) 300px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between">
                <blockquote className="text-[17px] font-medium leading-[1.55] tracking-[-0.015em] text-[#111827] sm:text-[20px] lg:text-[22px]">
                  “{active.quote}”
                </blockquote>

                <div className="mt-8 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[14px] font-semibold text-[#111827]">
                      {active.name}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#6B7280]">
                      {active.role}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="grid size-9 place-items-center rounded-full bg-[#111827] text-white transition-colors hover:bg-[#1F4A73] active:scale-95"
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="grid size-9 place-items-center rounded-full bg-[#111827] text-white transition-colors hover:bg-[#1F4A73] active:scale-95"
                    >
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </SectionShell>
    </section>
  );
}
