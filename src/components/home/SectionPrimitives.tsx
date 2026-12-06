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

export function TormynakMark({
  className = "size-6",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 3H20L17.5 7.5H12.5L8.5 21H3.8L7.8 7.5H2V3Z"
        fill="currentColor"
      />
      <path
        d="M19.5 3H30L27.5 7.5H23.2L19.2 21H14.5L19.5 3Z"
        fill="currentColor"
        fillOpacity="0.82"
      />
    </svg>
  );
}
