import Image from "next/image";
import Link from "next/link";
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

      {/* Giant architectural watermark */}
      <div
        className="pointer-events-none select-none overflow-hidden pt-2"
        aria-hidden="true"
      >
        <div className="mx-auto w-full max-w-[1440px] px-2">
          <Image
            src="/logo/logo_footer.png"
            alt=""
            width={1438}
            height={159}
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </footer>
  );
}
