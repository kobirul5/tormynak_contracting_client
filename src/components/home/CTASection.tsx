"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  EASE_ARCHITECTURAL,
  fadeUp,
  SECTION_VIEWPORT,
  staggerGroup,
} from "./motion";
import { Eyebrow, SectionShell, TormynakMark } from "./SectionPrimitives";

export default function CTASection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#121417] py-20 sm:py-24 lg:py-28"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.04, opacity: 0.75 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={SECTION_VIEWPORT}
        transition={{ duration: 1, ease: EASE_ARCHITECTURAL }}
      >
        <Image
          src="/images/cta-bg.jpg"
          alt="Dark luxury dressing room with fluted walnut paneling and illuminated smoked-glass cabinets"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/55"
          aria-hidden="true"
        />
      </motion.div>

      <SectionShell className="relative z-10">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-2">
          <motion.div
            variants={staggerGroup(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            className="self-start"
          >
            <motion.div variants={fadeUp}>
              <Eyebrow label="Get Started" light />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="max-w-[440px] text-[30px] font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-[38px] lg:text-[44px]"
            >
              Let’s Bring Your Dream Closet To Life
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.7, ease: EASE_ARCHITECTURAL }}
            className="w-full max-w-[460px] bg-[#F3F4F6] p-7 text-[#111827] shadow-2xl sm:p-9 lg:ml-auto"
          >
            <TormynakMark className="size-8 text-[#111827]" />

            <p className="mt-6 text-[16px] font-medium leading-[1.45] tracking-[-0.015em] text-[#111827] sm:text-[18px]">
              Ready To Transform Your Space? Step Into Bespoke Custom Storage
              Solutions That Elevate Your Home.
            </p>

            <div className="mt-6">
              <Link
                href="/coming-soon"
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#1F4A73] px-5 py-2.5 text-[12px] font-medium tracking-[0.02em] text-white transition-colors hover:bg-[#173A5C]"
              >
                <span>Book A Consultation</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </SectionShell>
    </section>
  );
}
