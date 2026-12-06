import Link from "next/link";
import { TormynakMark } from "@/components/home/SectionPrimitives";
import FooterColumns from "./components/FooterColumns";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#F3F4F6] text-[#111827]">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <FooterColumns />

        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E5E7EB] py-5 text-[11px] text-[#6B7280] sm:flex-row sm:items-center">
          <p>© 2026 Tormynak. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/coming-soon"
              className="transition-colors hover:text-[#1F4A73]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/coming-soon"
              className="transition-colors hover:text-[#1F4A73]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Giant architectural watermark matching the reference footer */}
      <div
        className="pointer-events-none select-none overflow-hidden pt-2 text-black/[0.06]"
        aria-hidden="true"
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center gap-3 px-2 sm:gap-5">
          <TormynakMark className="h-[11vw] w-[14vw] shrink-0" />
          <span className="text-[13.5vw] font-bold italic leading-[0.8] tracking-[-0.03em]">
            TORMYNAK
          </span>
        </div>
      </div>
    </footer>
  );
}
