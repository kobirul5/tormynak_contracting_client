"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { SOLUTIONS_LIST } from "./data";
import {
  EASE_ARCHITECTURAL,
  fadeUp,
  imageReveal,
  SECTION_VIEWPORT,
  staggerGroup,
} from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

export default function SolutionsSection() {
  const [openId, setOpenId] = useState<string>(SOLUTIONS_LIST[0].id);

  return (
    <section id="solutions" className="bg-[#F3F4F6] py-16 sm:py-20 lg:py-24">
      <SectionShell>
        <motion.div
          className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end"
          variants={staggerGroup(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
        >
          <div className="max-w-[540px]">
            <motion.div variants={fadeUp}>
              <Eyebrow label="What We Offer" />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-[#111827] sm:text-[36px] lg:text-[40px]"
            >
              Mastering The Art Of Organization From Vision To Installation
            </motion.h2>
          </div>

          <motion.div variants={fadeUp}>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-[3px] bg-[#1F4A73] px-5 py-2.5 text-[12px] font-medium tracking-[0.02em] text-white transition-colors hover:bg-[#173A5C]"
            >
              <span>View All Services</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <motion.div
            className="relative aspect-[4/4.4] overflow-hidden bg-[#E5E7EB]"
            variants={imageReveal}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
          >
            <Image
              src="/images/solutions-main.jpg"
              alt="Custom walk-in dressing room with central island and brass chandelier"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            className="divide-y divide-[#D1D5DB] border-y border-[#D1D5DB]"
            variants={staggerGroup(0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
          >
            {SOLUTIONS_LIST.map((item) => {
              const isOpen = openId === item.id;
              return (
                <motion.div key={item.id} variants={fadeUp} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-1 text-left transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-[12px] font-medium text-[#6B7280]">
                        {item.number}
                      </span>
                      <span className="text-[16px] font-medium tracking-[-0.01em] text-[#111827] sm:text-[18px]">
                        {item.title}
                      </span>
                    </div>
                    <span className="grid size-7 shrink-0 place-items-center text-[#374151]">
                      {isOpen ? (
                        <Minus className="size-4" aria-hidden="true" />
                      ) : (
                        <Plus className="size-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: EASE_ARCHITECTURAL,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pl-8 pr-2 pb-2">
                          <p className="mb-4 text-[13px] leading-[1.6] text-[#4B5563] sm:text-[14px]">
                            {item.description}
                          </p>
                          <div className="relative aspect-[16/9] overflow-hidden bg-[#E5E7EB]">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              sizes="(min-width: 1024px) 42vw, 90vw"
                              className="object-cover"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </SectionShell>
    </section>
  );
}
