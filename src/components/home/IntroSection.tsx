"use client";

import { motion } from "motion/react";
import { fadeUp, SECTION_VIEWPORT, staggerGroup } from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

export default function IntroSection() {
  return (
    <section id="about" className="bg-[#F1F1F1] py-12 sm:py-14 lg:py-16">
      <SectionShell>
        <motion.div
          variants={staggerGroup(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="w-full"
        >
          <motion.div variants={fadeUp}>
            <Eyebrow label="What we do" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="w-full text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1A1A1A] sm:text-[28px] lg:text-[36px] xl:text-[40px]"
          >
            Designing Custom Closet Systems That Elevate Your Home:{" "}
            <span className="text-[#7A7A7A]">
              Smart Storage, Personalized Layouts, And
            </span>{" "}
            Beautifully Crafted Built-Ins For Modern Living.
          </motion.h2>
        </motion.div>
      </SectionShell>
    </section>
  );
}
