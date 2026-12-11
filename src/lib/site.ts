import type { Metadata } from "next";

export const site = {
  name: "Shanthi Sofa Works",
  shortName: "Shanthi Sofa Works",
  founder: "Vicky Anand",
  tagline: "Bangalore's trusted sofa makers & restoration craftsmen",
  description:
    "Handcrafted custom sofas and expert sofa repair & restoration in Bangalore. 20+ years of craftsmanship, 2500+ happy homes, free doorstep inspection.",
  url: "https://shanthisofaworks.com",
  gst: "29CDGPA1249C1Z0",
  phone: "+918073391545",
  phoneDisplay: "+91 80733 91545",
  whatsapp: "918073391545",
  city: "Bangalore",
  founded: 2007,
  hours: "Mon – Sat, 9:00 AM – 8:00 PM",
  // Canonical NAP (Name-Address-Phone). Keep identical to Google Business
  // Profile and every citation — change it here and nowhere else.
  address: {
    street:
      "173, 12th Cross Rd, Teacher's Colony, Jakkasandra, 1st Block Koramangala",
    locality: "Koramangala",
    city: "Bengaluru",
    region: "KA",
    postalCode: "560034",
    country: "IN",
    full: "173, 12th Cross Rd, Teacher's Colony, Jakkasandra, 1st Block Koramangala, Bengaluru, Karnataka 560034",
  },
  socials: {
    facebook: "https://www.facebook.com/Shanthi-Sofas-pAnd-Furniture-Works-108132203386061/",
    instagram: "https://www.instagram.com/shanthi_sofaworks?igsh=MTNhMG51MGZyemRwcg%3D%3D&utm_source=qr",
    youtube: "https://www.youtube.com/@shanthisofaandfurniturewor9429",
  },
} as const;

/** Shared social-share image (1200×630). Swap public/og.jpeg to change it. */
export const ogImage = {
  url: "/og.jpeg",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.tagline}`,
} as const;

/**
 * Per-page metadata: adds a canonical URL plus page-specific Open Graph
 * title/description/image (Next does not derive these from `title`/`description`
 * on its own, so without this every page would share the layout's defaults).
 * `path` should match the deployed URL, i.e. keep the trailing slash.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${site.name}`,
      description,
      url: path,
      images: [ogImage],
    },
  };
}

export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const telLink = `tel:${site.phone}`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "New Furniture", href: "/furniture" },
  { label: "Repair & Restoration", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const stats = [
  { value: "20+", label: "Years of craft" },
  { value: "2500+", label: "Homes served" },
  { value: "Same day", label: "Inspection & quote" },
  { value: "100%", label: "In-house makers" },
] as const;

export const trustBadges = [
  "Free doorstep inspection",
  "Transparent, no-obligation quote",
  "In-house craftsmen",
  "Workmanship warranty",
] as const;

/* ---------------- New furniture (pillar 1) ---------------- */

export type Product = {
  slug: string;
  title: string;
  blurb: string;
  image: string;
};

export const productCategories: Product[] = [
  {
    slug: "l-shape",
    title: "L-Shape Sofas",
    blurb:
      "Space-smart corner seating, built to the exact dimensions of your living room.",
    image: "/images/site/furniture-l-shape.webp",
  },
  {
    slug: "sectional",
    title: "Sectional Sofas",
    blurb: "Modular sections you can rearrange as your home and family grow.",
    image: "/images/site/furniture-sectional.webp",
  },
  {
    slug: "leather",
    title: "Leather Sofas",
    blurb: "Full-grain and premium faux leather, hand-finished for a lasting feel.",
    image: "/images/site/furniture-leather.webp",
  },
  {
    slug: "fabric",
    title: "Fabric Sofas",
    blurb: "Hundreds of weaves and colours, matched to your light and lifestyle.",
    image: "/images/site/furniture-fabric.webp",
  },
  {
    slug: "wooden",
    title: "Wooden Sofas",
    blurb: "Solid teak and hardwood frames with crisp, timeless joinery.",
    image: "/images/site/furniture-wooden.webp",
  },
  {
    slug: "modular",
    title: "Modular Seating",
    blurb: "Mix-and-match pieces that adapt to open-plan and compact spaces alike.",
    image: "/images/site/furniture-modular.webp",
  },
  {
    slug: "office",
    title: "Office & Lounge",
    blurb: "Reception and breakout seating that reads professional and welcoming.",
    image: "/images/site/furniture-office.webp",
  },
  {
    slug: "luxury",
    title: "Luxury & Bespoke",
    blurb: "Statement pieces designed around a single room, a fabric, or an idea.",
    image: "/images/site/furniture-luxury.webp",
  },
];

export const foamOptions = [
  { title: "High-density", blurb: "Firm, long-lasting support that holds its shape for years." },
  { title: "Soft comfort", blurb: "A plush, sink-in seat for lounging and relaxed living." },
  { title: "Medium-density", blurb: "The balanced all-rounder for everyday family use." },
  { title: "Premium luxury", blurb: "Layered foams with a wrapped feel for a high-end finish." },
  { title: "Orthopedic support", blurb: "Extra back and posture support for longer sitting." },
  { title: "Customised", blurb: "Blended to the exact firmness and height you prefer." },
];

export const buildProcess = [
  { step: "01", title: "Consultation", blurb: "We visit, measure your space and understand how you live." },
  { step: "02", title: "Design & materials", blurb: "Choose frame, foam, fabric or leather with hands-on samples." },
  { step: "03", title: "Craft", blurb: "Your sofa is built in-house by our own seasoned makers." },
  { step: "04", title: "Delivery & setup", blurb: "We deliver, place and finish it perfectly in your room." },
];

/* ---------------- Repair & restoration (pillar 2) ---------------- */

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  image: string;
};

export const services: Service[] = [
  {
    slug: "repair",
    title: "Sofa Repair",
    blurb: "Sagging seats, broken frames, loose joints and worn springs made right.",
    image: "/images/site/service-repair.webp",
  },
  {
    slug: "upholstery",
    title: "Reupholstery",
    blurb: "A complete fabric or leather change that makes an old sofa feel brand new.",
    image: "/images/site/service-upholstery.webp",
  },
  {
    slug: "recliner",
    title: "Recliner Repair",
    blurb: "Manual and motorised mechanisms serviced, replaced and smoothed out.",
    image: "/images/site/service-recliner.webp",
  },
  {
    slug: "leather",
    title: "Leather Restoration",
    blurb: "Cracks, fading and peeling repaired, colour and sheen brought back.",
    image: "/images/site/service-leather.webp",
  },
  {
    slug: "cleaning",
    title: "Cleaning & Polishing",
    blurb: "Deep upholstery cleaning, stain removal and wood polishing.",
    image: "/images/site/service-cleaning.webp",
  },
  {
    slug: "foam",
    title: "Foam Replacement",
    blurb: "Fresh high-quality foam and cushion rebuilds for lost comfort.",
    image: "/images/site/service-foam.webp",
  },
];

export const repairProcess = [
  { step: "01", title: "Inspection", blurb: "Free doorstep visit to see the piece in your home." },
  { step: "02", title: "Assessment", blurb: "An honest diagnosis of what needs attention — and what doesn't." },
  { step: "03", title: "Material selection", blurb: "Pick fabric, foam and finish from real samples." },
  { step: "04", title: "Restoration", blurb: "Skilled repair, reupholstery and reinforcement in our workshop." },
  { step: "05", title: "Quality check", blurb: "Every seam, spring and mechanism checked before it leaves." },
  { step: "06", title: "Delivery & setup", blurb: "Returned, placed and finished in your room." },
];

export const repairVsReplace = [
  { point: "Cost", repair: "A fraction of a new sofa", replace: "Full retail price again" },
  { point: "Your frame", repair: "Keep the solid frame you trust", replace: "Unknown build quality" },
  { point: "Fit", repair: "Same perfect fit for your room", replace: "Re-measure and hope" },
  { point: "Timeline", repair: "Often days, not weeks", replace: "Order and wait" },
  { point: "Sustainability", repair: "Far less waste", replace: "Old sofa to landfill" },
];

// Real restoration jobs: before_N is paired with its finished shot gallery_N.
export const beforeAfter = [1, 2, 3, 5, 6, 7, 8].map((n) => ({
  id: `ba-${n}`,
  before: `/images/before/before_${n}.webp`,
  after: `/images/gallery/gallery_${n}.webp`,
}));

/* ---------------- Shared ---------------- */

export const faqs = [
  {
    q: "Do you charge for the inspection or quote?",
    a: "No. We visit your home, inspect the piece and give you a clear, no-obligation quote completely free.",
  },
  {
    q: "Should I repair my sofa or buy a new one?",
    a: "If the frame is sound, repair or reupholstery almost always costs far less and keeps the fit you love. We'll tell you honestly when a piece is better replaced.",
  },
  {
    q: "How long does a repair take?",
    a: "Many repairs are completed in a few days. Full reupholstery or custom builds take a little longer — we confirm the timeline with your quote.",
  },
  {
    q: "Do you offer doorstep service?",
    a: "Yes. We inspect at your home and, for most jobs, collect and return the piece. Same-day inspection is available across Bangalore.",
  },
  {
    q: "What areas do you serve?",
    a: "All of Bangalore — including Whitefield, Koramangala, HSR Layout, Indiranagar, Electronic City and surrounding areas.",
  },
  {
    q: "Is there a warranty on the work?",
    a: "Yes. Our craftsmanship is backed by a workmanship warranty, and we use quality materials built to last.",
  },
  {
    q: "Can you match my existing fabric or wood?",
    a: "We carry a wide range of fabrics, leathers and finishes and will help you match or deliberately refresh the look.",
  },
  {
    q: "Do you make fully custom sofas?",
    a: "Absolutely — custom size, shape, foam firmness, fabric and frame, all built in-house by our own craftsmen.",
  },
];

export const testimonials = [
  {
    name: "Abhi Raj",
    quote:
      "Excellent work by Vicky and team. It looks like new furniture, not a repaired one.",
  },
  {
    name: "Lekha Balakrishnan",
    quote:
      "Great work repairing our recliner, delivered on time and completely hassle-free.",
  },
  {
    name: "Jagadeesh Reddy",
    quote:
      "On-time delivery, lovely finishing and a very reasonable price. Highly recommend.",
  },
  {
    name: "Yashashvi Chand",
    quote:
      "A repeat customer since 2022 — the same professionalism and skill every single time.",
  },
  {
    name: "Prabudas Devadoss",
    quote:
      "Vicky visited our home and offered excellent upholstery design options. Brilliant service.",
  },
  {
    name: "Rajesh Dharmarajan",
    quote: "Gave our sofa for service and they did truly excellent work.",
  },
];

export const areas = [
  "Whitefield",
  "Electronic City",
  "HSR Layout",
  "Koramangala",
  "Indiranagar",
  "Jayanagar",
  "JP Nagar",
  "Bannerghatta Road",
  "Marathahalli",
  "Sarjapur Road",
  "Hebbal",
  "Yelahanka",
  "Rajajinagar",
  "Banashankari",
  "RR Nagar",
  "Malleshwaram",
  "BTM Layout",
];

export const serviceTypes = [
  "New custom sofa",
  "Reupholstery",
  "Sofa repair",
  "Recliner repair",
  "Leather restoration",
  "Cleaning & polishing",
  "Foam replacement",
  "Something else",
];
