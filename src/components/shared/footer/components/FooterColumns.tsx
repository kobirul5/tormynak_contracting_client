import Image from "next/image";
import Link from "next/link";
import { Building2, Mail, Phone } from "lucide-react";

const CORE_PAGES = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#solutions" },
];

const MORE_LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
  { label: "Careers & Partnership", href: "/coming-soon" },
];

export default function FooterColumns() {
  return (
    <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.15fr] lg:py-16">
      <div className="sm:col-span-2 lg:col-span-1">
        <Link
          href="/"
          className="inline-flex items-center transition-opacity hover:opacity-80"
          aria-label="Tormynak Contracting home"
        >
          <Image
            src="/logo/Mask group.png"
            alt="Tormynak Contracting"
            width={153}
            height={37}
            className="h-9 w-auto brightness-0"
          />
        </Link>

        <p className="mt-4 max-w-[270px] text-[12px] leading-[1.65] text-[#555B64]">
          If you&apos;re currently seeking high-quality services for your
          interior renovations and much, much more, don&apos;t hesitate to
          contact us.
        </p>

        <div className="mt-6 flex items-center gap-3">
          <Link
            className="grid size-9 place-items-center rounded-full bg-[#E6E8EB] text-[#1A1A1A] transition-colors hover:bg-[#1F4A73] hover:text-white"
            href="/coming-soon"
            aria-label="Facebook"
          >
            <svg
              className="size-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </Link>
          <Link
            className="grid size-9 place-items-center rounded-full bg-[#E6E8EB] text-[#1A1A1A] transition-colors hover:bg-[#1F4A73] hover:text-white"
            href="/coming-soon"
            aria-label="LinkedIn"
          >
            <svg
              className="size-3.5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
            </svg>
          </Link>
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-[13px] font-semibold text-[#111827]">
          Core Pages
        </h3>
        <ul className="space-y-3 text-[12px] text-[#4B5563]">
          {CORE_PAGES.map((link) => (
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

      <div>
        <h3 className="mb-4 text-[13px] font-semibold text-[#111827]">
          More Links
        </h3>
        <ul className="space-y-3 text-[12px] text-[#4B5563]">
          {MORE_LINKS.map((link) => (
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

      <div>
        <h3 className="mb-4 text-[13px] font-semibold text-[#111827]">
          Get In Touch
        </h3>
        <ul className="space-y-3.5 text-[12px] text-[#4B5563]">
          <li className="flex items-start gap-2.5">
            <Building2
              className="mt-0.5 size-4 shrink-0 text-[#4B5563]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <span className="leading-[1.5]">
              PO BOX 10151
              <br />
              Airdrie, AB T4A 0H5
            </span>
          </li>
          <li>
            <a
              href="tel:+14033837442"
              className="inline-flex items-center gap-2.5 transition-colors hover:text-[#1F4A73]"
            >
              <Phone
                className="size-4 shrink-0 text-[#4B5563]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>(403) 383-7442</span>
            </a>
          </li>
          <li>
            <a
              href="mailto:info@tormynak.ca"
              className="inline-flex items-center gap-2.5 transition-colors hover:text-[#1F4A73]"
            >
              <Mail
                className="size-4 shrink-0 text-[#4B5563]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>info@tormynak.ca</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
