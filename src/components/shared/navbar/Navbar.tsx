"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import NavbarActions from "./NavbarActions";

const NAV_LINKS = [
  { label: "Coming Soon", href: "/coming-soon" },
];

interface NavbarProps {
  variant?: "light" | "dark";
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

  const isDarkSurface = variant === "dark";

  const headerTone = isDarkSurface
    ? "bg-[#000000]/90 border-b border-white/10 backdrop-blur-xl"
      : isScrolled
        ? "bg-white/90 border-b border-[#087ef5]/10 backdrop-blur-xl shadow-[0_8px_30px_rgba(8,126,245,0.06)]"
      : "bg-transparent";

  const linkHoverTone = isDarkSurface
    ? "text-[#fdf2ea]/80 hover:text-white"
    : "text-[#586575] hover:text-[#087ef5]";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerTone}`}
    >
      <div className="mx-auto flex h-[92px] w-[min(1240px,calc(100%-64px))] items-center justify-between max-[620px]:h-16 max-[620px]:w-[calc(100%-40px)]">
        <Link
          href="/"
          className="inline-flex items-center transition-opacity hover:opacity-80"
          aria-label="Solenzé home"
        >
          <span
            className={`font-serif text-[24px] leading-none font-semibold tracking-[0.035em] max-[620px]:text-[20px] ${isDarkSurface ? "text-white" : "text-[#111113]"}`}
          >
            SOLENZÉ
          </span>
        </Link>

        <nav aria-label="Primary" className="mx-auto hidden items-center gap-[clamp(25px,3vw,48px)] md:flex">
          {NAV_LINKS.map((item) => <Link key={item.label} href={item.href} className={`text-xs font-medium tracking-wide transition-colors ${linkHoverTone}`}>{item.label}</Link>)}
        </nav>

        {/* Right Actions */}
        <NavbarActions
          isDarkSurface={isDarkSurface}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
          fintech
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
            className={`absolute top-[68px] right-5 left-5 z-50 mx-0 mb-4 overflow-hidden rounded-2xl border p-4 shadow-xl backdrop-blur-xl md:hidden ${
              isDarkSurface
                ? "border-white/15 bg-[#000000]/95 text-[#fdf2ea]"
                : "border-[#087ef5]/15 bg-white/98 text-[#23364b]"
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isDarkSurface
                      ? "hover:bg-white/10"
                      : "hover:bg-[#087ef5]/8"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#087ef5] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#0567ca]"
              >
                Login
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
