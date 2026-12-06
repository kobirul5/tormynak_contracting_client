"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  EASE_ARCHITECTURAL,
  fadeUp,
  SECTION_VIEWPORT,
  staggerGroup,
} from "./motion";
import { SectionShell } from "./SectionPrimitives";

export default function CTASection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#121417] py-16 sm:py-20 lg:py-24"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.04, opacity: 0.8 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={SECTION_VIEWPORT}
        transition={{ duration: 1, ease: EASE_ARCHITECTURAL }}
      >
        <Image
          src="/images/cta-bg.png"
          alt="Dark luxury dressing room with fluted walnut paneling and illuminated smoked-glass cabinets"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-black/20"
          aria-hidden="true"
        />
      </motion.div>

      <SectionShell className="relative z-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12 lg:gap-16">
          <motion.div
            variants={staggerGroup(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            className="self-start pt-1 lg:pt-2"
          >
            <motion.div
              variants={fadeUp}
              className="mb-3.5 inline-flex items-center gap-2.5"
            >
              <span
                className="inline-block size-2 rounded-[1px] bg-white"
                aria-hidden="true"
              />
              <span className="text-[13px] font-medium tracking-[0.02em] text-white/90 sm:text-[14px]">
                Contact Us
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="max-w-[500px] text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-white sm:text-[40px] lg:text-[46px]"
            >
              Let&apos;s Bring Your Dream
              <br className="hidden sm:inline" /> Vision To Life
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.7, ease: EASE_ARCHITECTURAL }}
            className="w-full max-w-[580px] rounded-[2px] bg-[#F2F2F2] p-8 text-[#1A1A1A] shadow-[0_24px_60px_rgba(0,0,0,0.32)] sm:p-10 md:mt-16 md:ml-auto lg:mt-24 lg:p-12"
          >
            <Image
              src="/logo/without_text.png"
              alt="Tormynak emblem"
              width={98}
              height={87}
              className="h-12 w-auto object-contain sm:h-14"
            />

            <h3 className="mt-8 text-[20px] font-semibold leading-[1.35] tracking-[-0.02em] text-[#1A1A1A] sm:mt-10 sm:text-[23px] lg:text-[25px]">
              Ready To Take The Next Step? Let&apos;s Create A Custom Storage
              Solution That Elevates Your Home.
            </h3>

            <div className="mt-7 sm:mt-8">
              <Link
                href="/coming-soon"
                className="inline-flex items-center justify-center rounded-[3px] bg-[#1F4A73] px-6 py-3 text-[13px] font-medium tracking-[0.01em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#173A5C] hover:shadow-md sm:text-[14px]"
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </SectionShell>
    </section>
  );
}
