"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavbarActionsProps {
  isDarkSurface: boolean;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export default function NavbarActions({
  isDarkSurface,
  isMobileMenuOpen,
  onToggleMobileMenu,
}: NavbarActionsProps) {
  return (
    <div className="flex items-center gap-3">
      <Link
        href="/#contact"
        className="hidden h-11 items-center justify-center whitespace-nowrap rounded-[2px] bg-[#244970] px-6 text-[12px] font-medium tracking-[0.01em] text-white transition-colors hover:bg-[#1B3A5B] md:inline-flex"
      >
        Book A Service
      </Link>
      <button
        type="button"
        onClick={onToggleMobileMenu}
        aria-expanded={isMobileMenuOpen}
        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        className={`grid size-9 place-items-center rounded-[3px] border transition-colors md:hidden ${
          isDarkSurface
            ? "border-white/25 bg-black/30 text-white hover:bg-white/10"
            : "border-[#D1D5DB] bg-white text-[#111827] hover:bg-[#F3F4F6]"
        }`}
      >
        {isMobileMenuOpen ? (
          <X className="size-4" aria-hidden="true" />
        ) : (
          <Menu className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
