export interface FeatureHighlight {
  id: string;
  label: string;
  sublabel: string;
  icon: "layout" | "shield" | "sparkles" | "clock";
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  dimensions: string;
  image: string;
  description: string;
}

export interface SolutionItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
}

export interface HotspotPreset {
  id: string;
  label: string;
  detail: string;
  swatch: string;
  dotTop: string;
  dotLeft: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  icon: "ruler" | "layers" | "lightbulb" | "award";
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  image: string;
}

export const FEATURES_STRIP: FeatureHighlight[] = [
  {
    id: "custom-fit",
    label: "Tailored Design",
    sublabel: "Built to exact room dimensions",
    icon: "layout",
  },
  {
    id: "built-to-last",
    label: "Built To Last",
    sublabel: "Furniture-grade cabinetry",
    icon: "shield",
  },
  {
    id: "precision-craft",
    label: "Smart Storage",
    sublabel: "Integrated lighting & hardware",
    icon: "sparkles",
  },
  {
    id: "fast-install",
    label: "Clean Install",
    sublabel: "Completed in 1–2 days",
    icon: "clock",
  },
];

export const CLIENT_LOGOS = [
  { id: "haven", name: "HAVEN BUILD", variant: "solid-navy" as const },
  { id: "suncrest", name: "Suncrest Homes", variant: "accent-gold" as const },
  { id: "atelier", name: "ATELIER NORTH", variant: "outline-navy" as const },
  { id: "verona", name: "VERONA INTERIORS", variant: "minimal" as const },
  { id: "meridian", name: "MERIDIAN", variant: "tracked" as const },
  { id: "oakridge", name: "Oakridge Living", variant: "warm-badge" as const },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "minimalist-wardrobe",
    title: "Minimalist Wardrobe",
    category: "Reach-In System",
    dimensions: "10ft × 8ft • Matte White & Oak",
    image: "/images/project-1.jpg",
    description:
      "Flush matte-white upper cabinetry paired with warm rift-cut oak drawers for calm everyday utility.",
  },
  {
    id: "custom-walk-in",
    title: "Walk-In Closet",
    category: "Primary Suite",
    dimensions: "14ft × 12ft • Architectural White",
    image: "/images/project-2.jpg",
    description:
      "Double-hang zones, adjustable display shelving, and soft-close accessory drawers tailored around your wardrobe.",
  },
  {
    id: "built-in-office",
    title: "Built-In Home Office",
    category: "Study & Storage",
    dimensions: "12ft × 9ft • Sage & Natural Wood",
    image: "/images/project-3.jpg",
    description:
      "Seamless wall-to-wall cabinetry combining concealed filing, open display cubbies, and a full workspace.",
  },
  {
    id: "dressing-gallery",
    title: "Boutique Dressing Room",
    category: "Luxury Island Suite",
    dimensions: "16ft × 14ft • Ivory & Brass",
    image: "/images/solutions-main.jpg",
    description:
      "Symmetrical open shelving, glass-front display doors, and a centerpiece dresser island.",
  },
];

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    id: "walk-in",
    number: "01",
    title: "Walk-In Closets",
    description:
      "Transform spacious dressing rooms with islands, glass-front cabinetry, double hanging zones, and integrated warm LED illumination.",
    image: "/images/solutions-walkin.jpg",
  },
  {
    id: "reach-in",
    number: "02",
    title: "Reach-In Closets",
    description:
      "Maximize compact bedroom footprints with smart vertical shelving, pull-out baskets, and tailored hanging configurations.",
    image: "/images/project-2.jpg",
  },
  {
    id: "pantry",
    number: "03",
    title: "Pantry Systems",
    description:
      "Full-extension spice racks, deep appliance shelves, wine cubbies, and crisp labeling zones built for effortless kitchen flow.",
    image: "/images/hero-closet.jpg",
  },
  {
    id: "home-office",
    number: "04",
    title: "Home Office Built-Ins",
    description:
      "Ergonomic desks, hidden cable management, and custom bookcases crafted to turn any room into a focused studio.",
    image: "/images/project-3.jpg",
  },
  {
    id: "mudroom",
    number: "05",
    title: "Garage & Mudroom",
    description:
      "Durable entry benches, ventilated shoe cubbies, coat lockers, and heavy-duty wall storage for busy households.",
    image: "/images/project-1.jpg",
  },
  {
    id: "laundry",
    number: "06",
    title: "Laundry & Linen Storage",
    description:
      "Pull-out hampers, folding countertops, overhead detergent cabinets, and vertical ironing storage.",
    image: "/images/process-closet.jpg",
  },
];

export const EXPERIENCE_PRESETS: HotspotPreset[] = [
  {
    id: "warm-oak",
    label: "Honey Oak + Warm LED",
    detail: "Recessed 3000K shelf lighting highlights folded knitwear and natural wood grain.",
    swatch: "#D4B996",
    dotTop: "42%",
    dotLeft: "46%",
  },
  {
    id: "matte-white",
    label: "Architectural Chalk",
    detail: "Scratch-resistant thermofoil finishes designed for bright, serene daily routines.",
    swatch: "#EFECE6",
    dotTop: "32%",
    dotLeft: "63%",
  },
  {
    id: "slate-ash",
    label: "Brushed Slate Hardware",
    detail: "Soft-close drawer glides, velvet jewelry inserts, and angled shoe shelves.",
    swatch: "#6B7280",
    dotTop: "68%",
    dotLeft: "64%",
  },
  {
    id: "midnight-navy",
    label: "Deep Navy Accents",
    detail: "Tailored contrast detailing and custom drawer fronts matched to your interior palette.",
    swatch: "#1F4A73",
    dotTop: "56%",
    dotLeft: "36%",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "In-Home Consultation",
    description:
      "We take laser measurements, inventory your wardrobe, and discuss how you use your space every day.",
  },
  {
    number: "02",
    title: "3D Design & Render",
    description:
      "Review photorealistic 3D layouts, finishes, and hardware options until every shelf and drawer fits your vision.",
  },
  {
    number: "03",
    title: "Custom Manufacturing",
    description:
      "Your cabinetry is precision-milled to order using furniture-grade boards and commercial soft-close hardware.",
  },
  {
    number: "04",
    title: "Precision Installation",
    description:
      "Our licensed installation team fits, levels, and cleans your finished closet—typically in just one to two days.",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    icon: "ruler",
    title: "Tailored To Every Inch",
    description:
      "Every module is custom-sized around your walls, ceilings, and collection—never relying on generic stock gaps.",
  },
  {
    icon: "layers",
    title: "Architectural Materials",
    description:
      "Thick 3/4-inch thermally fused panels, solid dovetail drawers, and brushed metal rods built to stay rigid for decades.",
  },
  {
    icon: "lightbulb",
    title: "Thoughtful Lighting & Detail",
    description:
      "Motion-activated warm LED channels, concealed hampers, and lined jewelry trays elevate daily routines.",
  },
  {
    icon: "award",
    title: "Lifetime Peace Of Mind",
    description:
      "Backed by our transferable structural warranty and dedicated white-glove service from sketch to install.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "claire",
    quote:
      "Working with Tormynak completely transformed our primary suite. Every shelf, shoe rack, and lighting detail feels intentional—we gained twice the storage without adding a single square foot.",
    name: "Claire Henderson",
    role: "Homeowner, Northbrook",
    image: "/images/testimonial-1.jpg",
  },
  {
    id: "marcus",
    quote:
      "From the 3D walkthrough to the two-day installation, the precision was unmatched. Our mudroom and pantry finally stay organized effortlessly even with three kids.",
    name: "Marcus & Elena Vance",
    role: "Custom Residence, Oak Park",
    image: "/images/solutions-main.jpg",
  },
  {
    id: "sophia",
    quote:
      "As an interior designer, I rely on partners who hit exact tolerances and timelines. Tormynak delivered museum-grade built-ins across four rooms on schedule.",
    name: "Sophia Laurent",
    role: "Principal, Atelier North",
    image: "/images/hero-closet.jpg",
  },
];
