import Image from "next/image";
import FooterColumns from "./components/FooterColumns";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#F1F1F1] text-[#111827]">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <FooterColumns />

        <div className="border-t border-[#E0E2E5] py-5 text-center text-[11px] text-[#4B5563]">
          <p>Copyright © 2025 Tormynak | Designed by Web Designer YYC</p>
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
