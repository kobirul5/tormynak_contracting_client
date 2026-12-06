"use client";

import { motion } from "motion/react";
import { CLIENT_LOGOS } from "./data";
import { fadeUp, SECTION_VIEWPORT, staggerGroup } from "./motion";
import { SectionShell } from "./SectionPrimitives";

function LogoBadge({
  name,
  variant,
}: {
  name: string;
  variant: (typeof CLIENT_LOGOS)[number]["variant"];
}) {
  switch (variant) {
    case "solid-navy":
      return (
        <div className="flex h-11 items-center justify-center rounded-[2px] bg-[#1F4A73] px-4 text-[11px] font-semibold tracking-[0.14em] text-white">
          {name}
        </div>
      );
    case "accent-gold":
      return (
        <div className="flex h-11 items-center justify-center gap-2 px-3 text-[12px] font-semibold tracking-tight text-[#111827]">
          <span className="size-4 rounded-sm bg-[#F59E0B]" aria-hidden="true" />
          <span>{name}</span>
        </div>
      );
    case "outline-navy":
      return (
        <div className="flex h-11 items-center justify-center border border-[#1F4A73]/30 bg-[#1F4A73]/5 px-4 text-[11px] font-bold tracking-[0.12em] text-[#1F4A73]">
          {name}
        </div>
      );
    case "minimal":
      return (
        <div className="flex h-11 items-center justify-center px-3 text-[12px] font-semibold tracking-[0.18em] text-[#1F2937]">
          {name}
        </div>
      );
    case "tracked":
      return (
        <div className="flex h-11 items-center justify-center px-3 font-serif text-[13px] font-medium tracking-[0.26em] text-[#374151]">
          {name}
        </div>
      );
    case "warm-badge":
      return (
        <div className="flex h-11 items-center justify-center rounded-[2px] bg-[#EFE6DC] px-4 text-[12px] font-semibold tracking-tight text-[#7C4A2D]">
          {name}
        </div>
      );
  }
}

export default function ClientsSection() {
  return (
    <section className="border-b border-[#E5E7EB]/70 bg-white py-12 sm:py-16">
      <SectionShell>
        <motion.div
          variants={staggerGroup(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
        >
          <motion.p
            variants={fadeUp}
            className="mb-7 text-[15px] font-medium tracking-[-0.01em] text-[#111827] sm:mb-8"
          >
            Our Clients
          </motion.p>

          <div className="grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
            {CLIENT_LOGOS.map((client) => (
              <motion.div
                key={client.id}
                variants={fadeUp}
                className="opacity-90 transition-opacity hover:opacity-100"
              >
                <LogoBadge name={client.name} variant={client.variant} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </SectionShell>
    </section>
  );
}
