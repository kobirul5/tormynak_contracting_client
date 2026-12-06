"use client";

import Link from "next/link";
import { Menu, Search, X } from "lucide-react";

interface NavbarActionsProps {
  isDarkSurface: boolean;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  fintech?: boolean;
}

export default function NavbarActions({
  isDarkSurface,
  isMobileMenuOpen,
  onToggleMobileMenu,
  fintech = false,
}: NavbarActionsProps) {
  if (fintech) {
    return (
      <div className="flex items-center gap-3">
        <Link href="/login" className="hidden min-w-[118px] h-12 place-items-center rounded-full bg-[#087ef5] text-sm font-semibold text-white md:inline-grid">Login</Link>
        <button type="button" onClick={onToggleMobileMenu} aria-expanded={isMobileMenuOpen} aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"} className="hidden size-10 place-items-center rounded-full border border-[#d9e7f3] bg-white text-[#111c2d] max-md:grid">
          {isMobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>
    );
  }
  const linkTone = isDarkSurface
    ? "text-[#fdf2ea]/85 hover:text-white"
    : "text-[#5b2108] hover:text-[#2b1810]";

  const pillTone = isDarkSurface
    ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
    : "border-[#672306]/20 bg-[#672306]/5 text-[#5b2108] hover:bg-[#672306]/10";

  return (
    <div className="flex items-center gap-3 sm:gap-5">
      <Link
        href="/coming-soon"
        aria-label="Explore Solenzé"
        className={`hidden items-center gap-1.5 text-xs font-medium tracking-wide transition-colors sm:inline-flex ${linkTone}`}
      >
        <Search className="size-3.5" />
        <span>Explore</span>
      </Link>

      <Link
        href="/coming-soon"
        className={`hidden text-xs font-medium tracking-wide transition-colors md:inline-flex ${linkTone}`}
      >
        Sign in
      </Link>

      <Link
        href="/coming-soon"
        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all ${pillTone}`}
      >
        <span>Get started</span>
      </Link>

      <button
        type="button"
        onClick={onToggleMobileMenu}
        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        className={`inline-flex size-9 items-center justify-center rounded-full border transition-colors md:hidden ${pillTone}`}
      >
        {isMobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
      </button>
    </div>
  );
}
