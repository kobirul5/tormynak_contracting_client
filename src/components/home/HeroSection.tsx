"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EASE_ARCHITECTURAL, fadeUp, staggerGroup } from "./motion";
import { SectionShell } from "./SectionPrimitives";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[600px] items-end overflow-hidden bg-[#1a1d22] pt-28 pb-12 sm:min-h-[680px] sm:pb-16 lg:min-h-[760px] lg:pb-20"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE_ARCHITECTURAL }}
      >
        <Image
          src="/hero/bg.png"
          alt="Custom walk-in closet interior with illuminated shaker cabinetry"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(255,255,255,0.48)_0%,rgba(255,255,255,0.24)_30%,rgba(255,255,255,0.08)_55%,transparent_78%)]"
          aria-hidden="true"
        />
      </motion.div>

      <SectionShell className="relative z-10">
        <motion.div
          className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"
          variants={staggerGroup(0.12, 0.1)}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={fadeUp}
            className="max-w-[560px] text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)] sm:text-[46px] lg:text-[54px]"
          >
            Custom Closets And Home Storage Made To Fit Your Life
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="flex max-w-[480px] flex-col items-start gap-5 lg:ml-auto"
          >
            <p className="text-[16px] leading-[1.6] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:text-[18px] lg:text-[19px]">
              Architectural walk-in wardrobes, built-in cabinetry, and tailored
              storage systems crafted to bring calm order and lasting value to
              every room in your home.
            </p>
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-[3px] bg-[#1F4A73] px-5 py-2.5 text-[12px] font-medium tracking-[0.02em] text-white transition-colors hover:bg-[#173A5C]"
            >
              <span>Explore More</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>
      </SectionShell>
    </section>
  );
}
