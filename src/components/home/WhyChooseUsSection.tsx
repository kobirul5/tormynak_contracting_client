"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { WHY_CHOOSE_ITEMS } from "./data";
import { EASE_ARCHITECTURAL, fadeUp, staggerGroup } from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

const VIEWPORT_SAFE = { once: true, amount: 0.05 } as const;

export default function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden bg-[#2b2d30] pt-14 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.04, opacity: 0.85 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={VIEWPORT_SAFE}
        transition={{ duration: 0.9, ease: EASE_ARCHITECTURAL }}
      >
        <Image
          src="/images/why-choose-bg.jpg"
          alt="Custom walk-in closet corridor with floor-to-ceiling architectural shelving"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/25"
          aria-hidden="true"
        />
      </motion.div>

      <SectionShell className="relative z-10">
        <motion.div
          className="mx-auto mb-10 max-w-[560px] text-center sm:mb-12"
          variants={staggerGroup(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_SAFE}
        >
          <motion.div variants={fadeUp}>
            <Eyebrow label="Why Choose Us" light />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-[34px] lg:text-[40px]"
          >
            The Reasons Homeowners
            <br className="hidden sm:inline" /> Prefer Our Work
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_SAFE}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: EASE_ARCHITECTURAL,
              }}
              className="flex min-h-[250px] flex-col bg-[#F4F5F7] p-6 transition-transform duration-300 hover:-translate-y-1 sm:min-h-[275px] sm:p-7"
            >
              <Image
                src={item.icon}
                alt=""
                width={32}
                height={32}
                className="size-8 shrink-0 object-contain"
              />

              <div className="mt-auto pt-12">
                <h3 className="min-h-[42px] text-[16px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#1A1A1A] lg:text-[17px]">
                  {item.title}
                </h3>
                <p className="mt-2.5 min-h-[60px] text-[12px] leading-[1.55] text-[#6B7280] sm:text-[12.5px]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionShell>
    </section>
  );
}
