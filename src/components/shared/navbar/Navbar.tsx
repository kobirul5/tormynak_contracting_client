"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import NavbarActions from "./NavbarActions";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#solutions" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
  { label: "Careers & Partnership", href: "/coming-soon" },
];

interface NavbarProps {
  variant?: "light" | "dark" | "hero";
}

export default function Navbar({ variant = "light" }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDarkSurface =
    variant === "dark" || (variant === "hero" && !isScrolled);

  const headerTone =
    variant === "dark"
      ? "bg-[#000000]/90 border-b border-white/10 backdrop-blur-xl"
      : variant === "hero"
        ? isScrolled
          ? "bg-white/95 border-b border-black/8 backdrop-blur-md shadow-xs"
          : "bg-black/15 border-b border-white/20 backdrop-blur-[2px]"
        : isScrolled
          ? "bg-white/95 border-b border-black/8 backdrop-blur-md shadow-xs"
          : "bg-transparent";

  const linkHoverTone = isDarkSurface
    ? "text-white/85 hover:text-white"
    : "text-[#374151] hover:text-[#1F4A73]";

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerTone}`}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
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
            priority
            className={`h-8 w-auto transition-all duration-300 ${
              isDarkSurface ? "" : "brightness-0"
            }`}
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 md:flex lg:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`whitespace-nowrap text-[13px] font-medium tracking-[0.01em] transition-colors ${linkHoverTone}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <NavbarActions
          isDarkSurface={isDarkSurface}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`absolute top-[76px] right-5 left-5 z-50 overflow-hidden rounded-md border p-4 shadow-xl backdrop-blur-xl md:hidden ${
              isDarkSurface
                ? "border-white/15 bg-[#111317]/95 text-white"
                : "border-black/10 bg-white/98 text-[#111827]"
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`rounded-sm px-3 py-2.5 text-sm font-medium transition-colors ${
                    isDarkSurface ? "hover:bg-white/10" : "hover:bg-[#F3F4F6]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-[2px] bg-[#244970] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#1B3A5B]"
              >
                Book A Service
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
