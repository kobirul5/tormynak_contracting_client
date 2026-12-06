"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "./data";
import {
  EASE_ARCHITECTURAL,
  fadeUp,
  SECTION_VIEWPORT,
  staggerGroup,
} from "./motion";
import { Eyebrow, SectionShell } from "./SectionPrimitives";

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const total = FEATURED_PROJECTS.length;

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const activeProject = FEATURED_PROJECTS[activeIndex];
  const prevProject = FEATURED_PROJECTS[prevIndex];
  const nextProject = FEATURED_PROJECTS[nextIndex];

  return (
    <section id="projects" className="bg-white py-16 sm:py-20 lg:py-24">
      <SectionShell>
        <motion.div
          className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end"
          variants={staggerGroup(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
        >
          <div>
            <motion.div variants={fadeUp}>
              <Eyebrow label="Featured Work" />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-[#111827] sm:text-[36px] lg:text-[40px]"
            >
              Crafted With Vision.
              <br />
              Finished With Precision.
            </motion.h2>
          </div>

          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveIndex(prevIndex)}
              aria-label="Previous featured project"
              className="grid size-10 place-items-center rounded-full bg-[#1F4A73] text-white transition-colors hover:bg-[#173A5C] active:scale-95"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(nextIndex)}
              aria-label="Next featured project"
              className="grid size-10 place-items-center rounded-full bg-[#1F4A73] text-white transition-colors hover:bg-[#173A5C] active:scale-95"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.75fr_1.5fr_0.75fr] lg:gap-7">
          {/* Left flanking project */}
          <motion.button
            type="button"
            onClick={() => setActiveIndex(prevIndex)}
            className="group hidden text-left lg:block"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.65, ease: EASE_ARCHITECTURAL }}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#F3F4F6]">
              <Image
                src={prevProject.image}
                alt={prevProject.title}
                fill
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-[13px] font-medium text-[#6B7280] transition-colors group-hover:text-[#111827]">
              {prevProject.title}
            </p>
          </motion.button>

          {/* Center featured project */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
              className="border border-[#E5E7EB] bg-[#FAFAFB] p-3 sm:p-4"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#E5E7EB]">
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex flex-col justify-between gap-2 px-1 pb-1 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-[#111827]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#6B7280]">
                    {activeProject.description}
                  </p>
                </div>
                <div className="shrink-0 text-left sm:text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1F4A73]">
                    {activeProject.category}
                  </p>
                  <p className="text-[11px] text-[#6B7280]">
                    {activeProject.dimensions}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right flanking project */}
          <motion.button
            type="button"
            onClick={() => setActiveIndex(nextIndex)}
            className="group hidden text-left lg:block"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.65, ease: EASE_ARCHITECTURAL }}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#F3F4F6]">
              <Image
                src={nextProject.image}
                alt={nextProject.title}
                fill
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-[13px] font-medium text-[#6B7280] transition-colors group-hover:text-[#111827]">
              {nextProject.title}
            </p>
          </motion.button>
        </div>

        {/* Mobile/tablet pagination dots */}
        <div className="mt-6 flex items-center justify-center gap-2 lg:hidden">
          {FEATURED_PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select ${project.title}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex ? "w-6 bg-[#1F4A73]" : "w-2 bg-[#D1D5DB]"
              }`}
            />
          ))}
        </div>
      </SectionShell>
    </section>
  );
}
