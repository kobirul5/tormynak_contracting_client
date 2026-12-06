import type { ReactNode } from "react";

export function SectionShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 ${className}`}
    >
      {children}
    </div>
  );
}

export function Eyebrow({
  label,
  light = false,
}: {
  label: string;
  light?: boolean;
}) {
  return (
    <div className="mb-3 inline-flex items-center gap-2">
      <span
        className={`inline-block size-1.5 rounded-[1px] ${
          light ? "bg-white/80" : "bg-[#1F4A73]"
        }`}
        aria-hidden="true"
      />
      <span
        className={`text-[11px] font-medium tracking-[0.04em] ${
          light ? "text-white/80" : "text-[#6B7280]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
