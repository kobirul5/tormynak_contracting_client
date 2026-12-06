import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Coming soon", href: "/coming-soon" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/coming-soon" },
      { label: "Careers", href: "/coming-soon" },
      { label: "Journal", href: "/coming-soon" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help center", href: "/coming-soon" },
      { label: "FAQs", href: "/coming-soon" },
      { label: "Contact us", href: "mailto:hello@solenze.example" },
    ],
  },
];

export default function FooterColumns() {
  return (
    <div className="grid grid-cols-[1.8fr_1fr_1fr_1fr] gap-10 py-[58px] pb-[45px] max-[850px]:gap-6 max-[620px]:grid-cols-2 max-[620px]:gap-x-5 max-[620px]:gap-y-8 max-[620px]:py-[42px] max-[620px]:pb-8">
      <div className="max-[620px]:col-span-full">
        <Link href="/coming-soon" className="inline-flex items-center transition-opacity hover:opacity-80" aria-label="Solenzé home">
          <span className="font-serif text-[26px] leading-none font-semibold tracking-[0.035em] text-[#111113]">SOLENZÉ</span>
        </Link>
        <p className="my-4 text-[11px] leading-[1.65] text-[#788594] max-[620px]:my-3">Your money, in good hands.<br />A secure digital wallet for everyday life.</p>
        <div className="flex gap-[9px]">
          <a className="grid size-8 place-items-center rounded-full border border-[#e0e6ec] text-[11px] font-bold text-[#425166]" href="/coming-soon" aria-label="Instagram">ig</a>
          <a className="grid size-8 place-items-center rounded-full border border-[#e0e6ec] text-[11px] font-bold text-[#425166]" href="/coming-soon" aria-label="LinkedIn">in</a>
          <a className="grid size-8 place-items-center rounded-full border border-[#e0e6ec] text-[11px] font-bold text-[#425166]" href="/coming-soon" aria-label="X">𝕏</a>
        </div>
      </div>
      {FOOTER_COLUMNS.map((column) => (
        <div key={column.heading}>
          <h3 className="my-[5px] mb-[19px] text-[13px] font-semibold">{column.heading}</h3>
          <ul className="m-0 list-none p-0 text-[10px] text-[#788594]">
            {column.links.map((link) => (
              <li className="mt-[13px] first:mt-0" key={link.label}><Link className="transition-colors hover:text-[#087ef5]" href={link.href}>{link.label}</Link></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
