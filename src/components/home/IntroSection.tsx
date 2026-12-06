"use client";

import { motion } from "motion/react";
import { fadeUp, SECTION_VIEWPORT, staggerGroup } from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

export default function IntroSection() {
  return (
    <section id="about" className="bg-[#F3F4F6] py-16 sm:py-20 lg:py-24">
      <SectionShell>
        <motion.div
          variants={staggerGroup(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="max-w-[1040px]"
        >
          <motion.div variants={fadeUp}>
            <Eyebrow label="About Us" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[#111827] sm:text-[32px] lg:text-[38px]"
          >
            Designing Custom Closet Systems That Elevate Your Home:{" "}
            <span className="font-normal text-[#4B5563]">
              Smart Storage, Personalized Layouts, And Beautifully Crafted
              Built-Ins For Modern Living
            </span>
          </motion.h2>
        </motion.div>
      </SectionShell>
    </section>
  );
}
