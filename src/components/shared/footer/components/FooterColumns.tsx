import Link from "next/link";
import { TormynakMark } from "@/components/home/SectionPrimitives";

const FOOTER_COLUMNS = [
  {
    heading: "Quick Links",
    links: [
      { label: "Home", href: "/#home" },
      { label: "About Us", href: "/#about" },
      { label: "Projects", href: "/#projects" },
      { label: "Process", href: "/#process" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Walk-In Closets", href: "/#solutions" },
      { label: "Reach-In Closets", href: "/#solutions" },
      { label: "Pantry Systems", href: "/#solutions" },
      { label: "Home Offices", href: "/#solutions" },
    ],
  },
  {
    heading: "Contact Info",
    links: [
      { label: "(555) 234-8910", href: "tel:+15552348910" },
      { label: "hello@tormynak.com", href: "mailto:hello@tormynak.com" },
      { label: "1420 Oak Ridge Ave, Suite 200", href: "/coming-soon" },
      { label: "Book Consultation", href: "/coming-soon" },
    ],
  },
];

export default function FooterColumns() {
  return (
    <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:py-16">
      <div className="sm:col-span-2 lg:col-span-1">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#111827] transition-opacity hover:opacity-80"
          aria-label="Tormynak home"
        >
          <TormynakMark className="h-5 w-6" />
          <span className="text-[16px] font-bold tracking-[0.06em] uppercase">
            TORMYNAK
          </span>
        </Link>

        <p className="mt-4 max-w-[260px] text-[12px] leading-[1.65] text-[#6B7280]">
          Custom closets, architectural built-ins, and smart home storage
          systems crafted to fit your life.
        </p>

        <div className="mt-5 flex items-center gap-2.5">
          <Link
            className="grid size-8 place-items-center rounded-sm border border-[#D1D5DB] bg-white text-[11px] font-semibold text-[#374151] transition-colors hover:border-[#1F4A73] hover:text-[#1F4A73]"
            href="/coming-soon"
            aria-label="Instagram"
          >
            IG
          </Link>
          <Link
            className="grid size-8 place-items-center rounded-sm border border-[#D1D5DB] bg-white text-[11px] font-semibold text-[#374151] transition-colors hover:border-[#1F4A73] hover:text-[#1F4A73]"
            href="/coming-soon"
            aria-label="LinkedIn"
          >
            IN
          </Link>
          <Link
            className="grid size-8 place-items-center rounded-sm border border-[#D1D5DB] bg-white text-[11px] font-semibold text-[#374151] transition-colors hover:border-[#1F4A73] hover:text-[#1F4A73]"
            href="/coming-soon"
            aria-label="Pinterest"
          >
            PT
          </Link>
        </div>
      </div>

      {FOOTER_COLUMNS.map((column) => (
        <div key={column.heading}>
          <h3 className="mb-4 text-[13px] font-semibold text-[#111827]">
            {column.heading}
          </h3>
          <ul className="space-y-2.5 text-[12px] text-[#6B7280]">
            {column.links.map((link) => (
              <li key={link.label}>
                <Link
                  className="transition-colors hover:text-[#1F4A73]"
                  href={link.href}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
