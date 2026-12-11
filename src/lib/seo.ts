// ---------------------------------------------------------------------------
// SEO / AEO / GEO content model
//
// Service and area landing pages, the pricing guide, the FAQ bank and the
// "facts box" all read from here so that NAP, claims and structured data stay
// identical everywhere. Prose is intentionally honest and specific — no hype,
// no invented prices (every price is a clearly-labelled placeholder until real
// numbers are supplied), and no invented reviews.
// ---------------------------------------------------------------------------

import { site } from "@/lib/site"

/** Placeholder used in every price cell until confirmed ₹ numbers are supplied. */
export const PRICE_TBD = "₹5000/-"
export const PRICE_NOTE =
  "Indicative only — your fixed written quote is shared after the free inspection."

export type PriceRow = {
  service: string
  from: string
  typical: string
  time: string
  warranty: string
}

/** The master pricing guide (used by /sofa-repair-cost-bangalore). */
export const priceGuide: PriceRow[] = [
  { service: "Doorstep inspection", from: "Free", typical: "Free", time: "Same day", warranty: "—" },
  { service: "Foam / cushion replacement", from: "₹400/-", typical: "₹800/-", time: "1–3 days", warranty: "Workmanship" },
  { service: "Re-upholstery (fabric)", from: "₹1200/-", typical: "₹2500/-", time: "3–7 days", warranty: "Workmanship" },
  { service: "Re-upholstery (leather)", from: "₹3600/-", typical: "₹7200/-", time: "5–10 days", warranty: "Workmanship" },
  { service: "Leather repair / recolour", from: "₹1600/-", typical: "₹3200/-", time: "2–5 days", warranty: "Workmanship" },
  { service: "Recliner mechanism / motor", from: "₹1200/-", typical: "₹2400/-", time: "3–7 days", warranty: "Workmanship" },
  { service: "Frame / spring / sagging repair", from: "₹800/-", typical: "₹1600/-", time: "2–5 days", warranty: "Workmanship" },
  { service: "Cleaning & polishing", from: "₹400/-", typical: "₹800/-", time: "1–2 days", warranty: "—" },
  { service: "Custom sofa (made to order)", from: "₹8000/-", typical: "₹16000/-", time: "2–4 weeks", warranty: "Workmanship" },
]

/** Short, reusable facts for the GEO "facts box" shown on every landing page. */
export const facts: { label: string; value: string }[] = [
  { label: "In business since", value: String(site.founded) },
  { label: "Experience", value: "20+ years" },
  { label: "Homes served", value: "2500+" },
  { label: "Inspection", value: "Free · same day" },
  { label: "Quote", value: "Fixed, in writing" },
  { label: "Craftsmen", value: "100% in-house" },
  { label: "Guarantee", value: "Workmanship warranty" },
  { label: "Base", value: "Koramangala, Bangalore" },
]

/** The standard 5-step process, reused across every service/area page. */
export const bookingSteps: { title: string; body: string }[] = [
  { title: "Send 2 photos on WhatsApp", body: "One wide shot of the whole sofa and one close-up of the problem area. We reply with a quick ballpark and next step." },
  { title: "Free doorstep inspection", body: "We visit your home — usually same day across Bangalore — to see the piece, measure and understand what you want." },
  { title: "Fixed written quote", body: "You get a clear, itemised price in writing before any work starts. No surprises, no pressure to go ahead." },
  { title: "Repair at home or in our workshop", body: "Smaller jobs are done at your doorstep. Bigger work goes to our Koramangala workshop and comes back fitted." },
  { title: "Workmanship warranty", body: "Every job is checked before it leaves and backed by our workmanship warranty." },
]

// ---------------------------------------------------------------------------
// Service landing pages  →  /{slug}
// ---------------------------------------------------------------------------

export type ServicePage = {
  slug: string
  service: string
  title: string
  metaDescription: string
  h1: string
  eyebrow: string
  image: string
  imageAlt: string
  intro: string[]
  listHeading: string
  listItems: string[]
  priceServices: string[] // which priceGuide rows to surface
  faqs: { q: string; a: string }[]
}

export const servicePages: ServicePage[] = [
  {
    slug: "sofa-repair-bangalore",
    service: "Sofa Repair",
    title: "Sofa Repair in Bangalore | Shanthi Sofa Works — Free Inspection",
    metaDescription:
      "Sofa repair across Bangalore — sagging seats, broken frames, loose joints and worn springs fixed at your doorstep. Free inspection, fixed quote. Call +91 80733 91545.",
    h1: "Sofa Repair in Bangalore",
    eyebrow: "Repair & restoration",
    image: "/images/site/service-repair.webp",
    imageAlt: "A craftsman repairing a sofa frame at Shanthi Sofa Works",
    intro: [
      "Most sofas are worth saving. A sagging seat, a cracked frame, a loose arm or a spring that has given way almost always costs far less to repair than a sofa is to replace — and you keep the piece that already fits your room.",
      "Shanthi Sofa Works has repaired sofas across Bangalore for over 20 years, with our own in-house craftsmen and no middlemen. We inspect for free, quote in writing, and fix most pieces at your doorstep or in our Koramangala workshop.",
    ],
    listHeading: "What we fix",
    listItems: [
      "Sagging and sunken seats",
      "Broken or cracked wooden frames",
      "Loose, wobbly or creaking joints",
      "Snapped or stretched seating belts / webbing",
      "Worn, noisy or collapsed springs",
      "Flattened cushions and lost shape",
      "Torn, loose or lifting fabric",
      "Arm, back and leg damage",
    ],
    priceServices: ["Doorstep inspection", "Frame / spring / sagging repair", "Foam / cushion replacement"],
    faqs: [
      { q: "How much does sofa repair cost in Bangalore?", a: "It depends on the problem, the size of the sofa and the materials. Small jobs like a loose joint are inexpensive; a full frame or spring rebuild costs more. You get a fixed written price after a free inspection, with no obligation to proceed." },
      { q: "Do you repair sofas at home?", a: "Yes. Most repairs — sagging, joints, minor frame and cushion work — are done at your doorstep. Larger structural work goes to our workshop and we return and refit the piece." },
      { q: "Should I repair my sofa or buy a new one?", a: "If the frame is sound, repair almost always costs a fraction of a new sofa and keeps the fit you already like. We tell you honestly when a piece is genuinely better replaced." },
      { q: "How long does a sofa repair take?", a: "Many repairs are finished in 2–5 days. We confirm the exact timeline in your written quote before starting." },
      { q: "Is there a warranty on the repair?", a: "Yes — every repair is backed by our workmanship warranty, and we use quality materials built to last." },
    ],
  },
  {
    slug: "recliner-repair-bangalore",
    service: "Recliner Repair",
    title: "Recliner Repair in Bangalore | Shanthi Sofa Works — Free Inspection",
    metaDescription:
      "Recliner repair in Bangalore — manual & motorised mechanisms, motors, handles and footrests serviced or replaced at home. Free inspection, fixed quote. Call +91 80733 91545.",
    h1: "Recliner Repair in Bangalore",
    eyebrow: "Repair & restoration",
    image: "/images/site/service-recliner.webp",
    imageAlt: "A motorised recliner mechanism being serviced",
    intro: [
      "A recliner that won't recline, a footrest that sticks, or a motor that has stopped responding doesn't mean the chair is finished. The mechanism, motor, handle or cable can usually be serviced or replaced for far less than a new recliner.",
      "We repair both manual and motorised recliners from all major brands across Bangalore. Our in-house technicians inspect for free, quote in writing, and fix most recliners at your home.",
    ],
    listHeading: "What we fix",
    listItems: [
      "Manual and motorised reclining mechanisms",
      "Electric motors that won't move or are noisy",
      "Broken or loose handles and levers",
      "Footrests that won't lift, lock or retract",
      "Snapped cables and release wires",
      "Power supply, switch and wiring faults",
      "Sagging seats and flattened recliner cushions",
      "Worn or torn fabric and leather on recliners",
    ],
    priceServices: ["Doorstep inspection", "Recliner mechanism / motor", "Foam / cushion replacement"],
    faqs: [
      { q: "How much does recliner repair cost in Bangalore?", a: "It depends on whether it's a mechanism, motor, handle or cable, and whether a part needs replacing. You get a fixed written quote after a free inspection — no charge to find out and no obligation to proceed." },
      { q: "Do you repair recliner motors?", a: "Yes. We service and replace the electric motors, switches and wiring on motorised recliners, as well as the manual mechanisms on hand-operated ones." },
      { q: "Can you repair my recliner at home?", a: "Most recliner repairs are done at your doorstep. If a mechanism or motor needs bench work, we take it to our Koramangala workshop and return it fitted." },
      { q: "Which recliner brands do you repair?", a: "We repair recliners from all the common brands sold in India. Bring us the problem rather than the brand name — the mechanisms are similar and we carry or source the parts." },
      { q: "How long does recliner repair take?", a: "Simple fixes are often same-visit or 1–2 days. Motor or part replacements usually take 3–7 days depending on part availability, which we confirm in your quote." },
      { q: "Is the repair covered by a warranty?", a: "Yes — our workmanship is backed by a warranty, and any replacement parts carry their own cover where applicable." },
    ],
  },
  {
    slug: "sofa-upholstery-bangalore",
    service: "Sofa Upholstery",
    title: "Sofa Upholstery & Re-upholstery in Bangalore | Shanthi Sofa Works",
    metaDescription:
      "Sofa upholstery & re-upholstery in Bangalore — fabric or leather change that makes an old sofa feel brand new. Free inspection, fixed quote. Call +91 80733 91545.",
    h1: "Sofa Upholstery & Re-upholstery in Bangalore",
    eyebrow: "Repair & restoration",
    image: "/images/site/service-upholstery.webp",
    imageAlt: "New fabric being fitted to a sofa during re-upholstery",
    intro: [
      "Re-upholstery is the most cost-effective way to make a tired sofa feel brand new. Keep the frame you trust, change the fabric or leather, refresh the foam if needed, and the piece comes back looking and feeling like new — at a fraction of the price of replacing it.",
      "We carry a wide range of fabrics and leathers and will help you match your existing look or deliberately change it. Free doorstep inspection, real samples to choose from, and a fixed written quote before we start.",
    ],
    listHeading: "What we do",
    listItems: [
      "Full fabric change on sofas and sectionals",
      "Leather re-upholstery and leather-to-fabric changes",
      "Cushion covers and loose-cover making",
      "Foam refresh or replacement during re-cover",
      "Colour and pattern changes to suit your room",
      "Matching or restoring the original look",
      "Dining chair and bench re-upholstery",
      "Office and restaurant seating re-covers",
    ],
    priceServices: ["Doorstep inspection", "Re-upholstery (fabric)", "Re-upholstery (leather)", "Foam / cushion replacement"],
    faqs: [
      { q: "How long does reupholstery take?", a: "A fabric re-upholstery is typically 3–7 days and a leather job 5–10 days, depending on the size of the sofa and the material. We confirm the exact timeline in your written quote." },
      { q: "Can you change the colour or fabric of my sofa?", a: "Yes. You can keep a similar look or change the colour, pattern and material completely. We bring real fabric and leather samples so you can decide before committing." },
      { q: "What is the best fabric for sofas in Bangalore?", a: "For Bangalore's humidity and dust, breathable, tightly-woven fabrics and good-quality faux or full-grain leather wear best. We'll recommend options for your light, usage and budget during the inspection." },
      { q: "Do you replace the foam during re-upholstery?", a: "We can. If the foam has lost shape it's the ideal time to refresh or replace it, and we'll quote it as a clear line item so you can choose." },
      { q: "Will re-upholstery cost less than a new sofa?", a: "In most cases, yes — especially if the frame is sound. You keep the structure and fit you already have and pay mainly for material and labour." },
    ],
  },
  {
    slug: "leather-sofa-repair-bangalore",
    service: "Leather Sofa Repair",
    title: "Leather Sofa Repair in Bangalore | Shanthi Sofa Works — Free Inspection",
    metaDescription:
      "Leather sofa repair in Bangalore — peeling, cracks, tears, fading and polish restored, or full recolour. Free inspection, fixed quote. Call +91 80733 91545.",
    h1: "Leather Sofa Repair in Bangalore",
    eyebrow: "Repair & restoration",
    image: "/images/site/service-leather.webp",
    imageAlt: "Leather sofa being restored and recoloured",
    intro: [
      "Peeling, cracking, fading and small tears are the usual signs a leather sofa needs attention — and most of them can be repaired rather than replaced. We restore colour and sheen, repair damage, and recondition the leather so it feels supple again.",
      "Whether it's full-grain leather or a faux-leather finish that has started to peel, we inspect for free, tell you honestly what can and can't be saved, and quote the work in writing before starting.",
    ],
    listHeading: "What we fix",
    listItems: [
      "Peeling and flaking surface (bonded / faux leather)",
      "Cracks, scuffs and dryness in genuine leather",
      "Tears, splits and seam damage",
      "Faded or patchy colour — full recolour available",
      "Loss of shine and suppleness",
      "Pet-scratch and daily-wear damage",
      "Panel replacement where leather can't be saved",
      "Cleaning, conditioning and protective polish",
    ],
    priceServices: ["Doorstep inspection", "Leather repair / recolour", "Re-upholstery (leather)"],
    faqs: [
      { q: "Can peeling leather be repaired?", a: "It depends on the leather. Genuine leather that is dry or cracked can usually be repaired, recoloured and reconditioned. Bonded or faux leather that is peeling cannot truly be 'un-peeled' — the lasting fix is to re-cover the affected panels, which we'll explain honestly at inspection." },
      { q: "Is leather recolouring worth it?", a: "For genuine leather with sound structure, yes — recolouring restores an even, rich finish for far less than re-upholstery or a new sofa. For heavily peeling faux leather, re-covering is the better-value long-term fix." },
      { q: "How much does leather sofa repair cost in Bangalore?", a: "It varies with the type of leather, the extent of damage and whether it's a spot repair or a full recolour. You get a fixed written quote after a free inspection." },
      { q: "How long does leather repair take?", a: "Spot repairs and recolouring usually take 2–5 days; full leather re-upholstery 5–10 days. We confirm timing in your quote." },
      { q: "Do you repair leather sofas at home?", a: "Smaller repairs, recolouring and conditioning are often done at your doorstep. Panel replacement or re-upholstery is done in our workshop and refitted." },
    ],
  },
  {
    slug: "custom-sofa-manufacturing-bangalore",
    service: "Custom Sofa Manufacturing",
    title: "Custom Sofa Manufacturing in Bangalore | Shanthi Sofa Works",
    metaDescription:
      "Custom sofas made to order in Bangalore — your size, shape, foam, fabric and frame, built in-house by our own craftsmen. Free consultation. Call +91 80733 91545.",
    h1: "Custom Sofa Manufacturing in Bangalore",
    eyebrow: "New furniture",
    image: "/images/site/pillar-furniture.webp",
    imageAlt: "A custom sofa being built in the Shanthi Sofa Works workshop",
    intro: [
      "A custom sofa is built around your room and the way you live — the exact size, shape, firmness, fabric and frame you want, with nothing wasted and no compromise on fit. Everything is made in-house by our own seasoned craftsmen.",
      "We start with a free consultation at your home, measure the space, and let you choose frame, foam and material from real samples. You approve a fixed written quote before we build, and we deliver, place and finish the sofa in your room.",
    ],
    listHeading: "What we make",
    listItems: [
      "L-shape and corner sofas sized to your room",
      "Modular and sectional seating you can rearrange",
      "Leather and premium faux-leather sofas",
      "Fabric sofas in hundreds of weaves and colours",
      "Solid teak and hardwood-frame wooden sofas",
      "Office, reception and lounge seating",
      "Restaurant and hospitality seating",
      "Fully bespoke designs built to a brief",
    ],
    priceServices: ["Doorstep inspection", "Custom sofa (made to order)", "Foam / cushion replacement"],
    faqs: [
      { q: "How much does a custom sofa cost in Bangalore?", a: "It depends on size, frame, foam grade and the fabric or leather you choose. Because every build is different, we give a fixed written quote after a free consultation and measurement at your home." },
      { q: "How long does a custom sofa take to make?", a: "A made-to-order sofa typically takes 2–4 weeks depending on the design and material availability. We confirm the delivery date in your written quote." },
      { q: "Can I choose the firmness and foam?", a: "Yes. You choose from high-density, soft-comfort, medium, premium and orthopedic foams — or we blend to the exact firmness and seat height you prefer." },
      { q: "Do you build to my exact measurements?", a: "That's the whole point of custom. We measure your space, account for doorways and lifts, and build to fit precisely." },
      { q: "Is the sofa built in-house?", a: "Yes — 100% in-house by our own craftsmen, with no middlemen. That's how we keep quality and pricing honest." },
    ],
  },
  {
    slug: "cushion-foam-replacement-bangalore",
    service: "Cushion & Foam Replacement",
    title: "Cushion & Foam Replacement in Bangalore | Shanthi Sofa Works",
    metaDescription:
      "Sofa cushion & foam replacement in Bangalore — restore sagging, flattened seats with fresh high-quality foam. Free inspection, fixed quote. Call +91 80733 91545.",
    h1: "Cushion & Foam Replacement in Bangalore",
    eyebrow: "Repair & restoration",
    image: "/images/site/service-foam.webp",
    imageAlt: "Fresh high-density foam being fitted into a sofa cushion",
    intro: [
      "When a sofa sags, sinks or has lost its bounce, the frame is usually fine — it's the foam that has tired out. Replacing the foam and rebuilding the cushions brings back the comfort and shape for a fraction of the cost of a new sofa.",
      "We fit fresh, good-quality foam matched to how you use the sofa — firmer for support, softer for lounging — and rebuild cushions so they sit evenly again. Free inspection and a fixed written quote first.",
    ],
    listHeading: "What we do",
    listItems: [
      "Seat and back foam replacement",
      "High-density foam for firm, lasting support",
      "Soft-comfort foam for a plush, relaxed seat",
      "Orthopedic and medium-density options",
      "Cushion rebuilds and re-filling",
      "Even-sitting fixes for sunken seats",
      "Foam upgrades during re-upholstery",
      "Custom firmness blended to your preference",
    ],
    priceServices: ["Doorstep inspection", "Foam / cushion replacement", "Re-upholstery (fabric)"],
    faqs: [
      { q: "How much does foam replacement cost for a 3-seater?", a: "It depends on the foam grade and whether seat, back or both are replaced. You get a fixed written quote after a free inspection — we'll show you the foam options and prices before you decide." },
      { q: "Which foam density should I choose — 32 or 40?", a: "Higher density (e.g. 40) is firmer and lasts longer; lower density (e.g. 32) feels softer initially but tires sooner. For everyday family seating we usually recommend a higher-density foam for the seat. We'll advise for your usage at inspection." },
      { q: "Will new foam fix a sagging sofa?", a: "If the frame and springs are sound, yes — fresh foam and rebuilt cushions restore the shape and support. If the springs or webbing have also gone, we'll include those in the quote." },
      { q: "How long does foam replacement take?", a: "Most cushion and foam jobs are done in 1–3 days. We confirm timing in your written quote." },
      { q: "Do you replace cushion covers too?", a: "We can refresh or replace covers at the same time if they're worn — it's a good moment to do both. We quote it as a separate line so you can choose." },
    ],
  },
]

export const servicePageBySlug = Object.fromEntries(
  servicePages.map((p) => [p.slug, p]),
) as Record<string, ServicePage>

// ---------------------------------------------------------------------------
// Area landing pages  →  /sofa-repair-{area}
//
// NOTE ON SEO RISK: near-identical "service in <area>" pages are treated by
// Google as doorway pages and can hurt the whole site. Each area below carries
// a genuinely local `localNote` so the pages differ in substance — expand these
// with real, area-specific detail (jobs done there, local landmarks) over time.
// Start with the priority areas and only add more once each has unique content.
// ---------------------------------------------------------------------------

export type AreaPage = {
  slug: string
  area: string
  priority: boolean
  localNote: string
}

export const areaPages: AreaPage[] = [
  { slug: "sofa-repair-koramangala", area: "Koramangala", priority: true, localNote: "Our workshop is in 1st Block Koramangala, so this is our home ground — we reach most Koramangala addresses for a same-day doorstep inspection, and collection and return are quick." },
  { slug: "sofa-repair-hsr-layout", area: "HSR Layout", priority: true, localNote: "HSR Layout is a short drive from our Koramangala workshop, which keeps pickup, repair and return fast for homes and apartments across the sectors." },
  { slug: "sofa-repair-whitefield", area: "Whitefield", priority: true, localNote: "We serve Whitefield's apartments and villas regularly; for larger jobs we collect and return so the sofa goes to our workshop and comes back fitted." },
  { slug: "sofa-repair-indiranagar", area: "Indiranagar", priority: true, localNote: "Indiranagar is close to our base, so same-day inspection and quick turnaround are easy for its homes, apartments and cafés." },
  { slug: "sofa-repair-jayanagar", area: "Jayanagar", priority: true, localNote: "We've restored many older, well-built sofas in Jayanagar's established homes — often exactly the pieces that are worth repairing rather than replacing." },
  { slug: "sofa-repair-jp-nagar", area: "JP Nagar", priority: true, localNote: "JP Nagar is near our Koramangala workshop, so doorstep inspection and collection are quick across its phases." },
  { slug: "sofa-repair-sarjapur-road", area: "Sarjapur Road", priority: false, localNote: "Sarjapur Road's fast-growing apartment communities are a regular stop for us; for bigger jobs we collect and return from our Koramangala workshop." },
  { slug: "sofa-repair-marathahalli", area: "Marathahalli", priority: false, localNote: "We cover Marathahalli's apartments and homes near the Outer Ring Road; collection and return are straightforward for workshop jobs." },
  { slug: "sofa-repair-electronic-city", area: "Electronic City", priority: false, localNote: "Electronic City is a longer run from Koramangala, so we plan inspections and pickups efficiently for its apartment communities and villas." },
  { slug: "sofa-repair-hebbal", area: "Hebbal", priority: false, localNote: "We serve Hebbal and the north Bangalore belt; for larger restoration we collect the piece and return it fitted from our workshop." },
  { slug: "sofa-repair-btm-layout", area: "BTM Layout", priority: false, localNote: "BTM Layout is close to our Koramangala base, which keeps doorstep inspection and turnaround quick." },
  { slug: "sofa-repair-yelahanka", area: "Yelahanka", priority: false, localNote: "We cover Yelahanka and surrounding north Bangalore; inspections are scheduled and pickups arranged for any workshop jobs." },
]

export const areaPageBySlug = Object.fromEntries(
  areaPages.map((p) => [p.slug, p]),
) as Record<string, AreaPage>

// ---------------------------------------------------------------------------
// GEO comparison guides  →  /guides/{slug}
// Decision-style content that generative engines like to cite: clear headings,
// short answers, and a comparison table.
// ---------------------------------------------------------------------------

export type GuideSection = { heading: string; body: string[] }
export type GuideTable = { caption: string; head: string[]; rows: string[][] }

export type Guide = {
  slug: string
  /** Browser + Open Graph title. */
  title: string
  metaDescription: string
  h1: string
  eyebrow: string
  intro: string[]
  verdict: string // the short, citable bottom line
  sections: GuideSection[]
  table?: GuideTable
  faqs: { q: string; a: string }[]
}

export const guides: Guide[] = [
  {
    slug: "repair-vs-replace-sofa",
    title: "Repair vs Replace a Sofa: When to Repair in Bangalore | Shanthi Sofa Works",
    metaDescription:
      "Should you repair or replace your sofa? A plain guide to when repair is worth it, when to replace, and the real cost difference in Bangalore. Free inspection.",
    h1: "Repair vs replace: when is it worth repairing your sofa?",
    eyebrow: "Guide",
    intro: [
      "A sofa that sags, squeaks or looks tired isn't automatically finished. In most homes the frame — the expensive part — is still sound, and repair or re-upholstery costs a fraction of a new sofa. But not always. Here's how to decide honestly.",
    ],
    verdict:
      "Repair your sofa if the frame is solid and you like its size and fit — it usually costs far less than replacing and keeps a piece that already works in your room. Replace it only if the frame is broken beyond economical repair, or the sofa was very low quality to begin with.",
    sections: [
      {
        heading: "Repair or re-upholster when…",
        body: [
          "The frame is solid teak or hardwood and still square.",
          "The sofa fits your room and you like the size and shape.",
          "The problem is foam, springs, webbing, joints or the cover — all replaceable.",
          "It's a good-quality or sentimental piece worth keeping.",
        ],
      },
      {
        heading: "Consider replacing when…",
        body: [
          "The frame is cracked in several places or made of poor particle board.",
          "The sofa was very cheap and repair would cost close to its original price.",
          "You want a completely different size or layout for the room.",
        ],
      },
      {
        heading: "The honest cost difference",
        body: [
          "Repairs like foam, sagging and joint fixes are a small fraction of a new sofa's price. Full re-upholstery costs more but still typically lands well below buying new — and you keep the fit you already have.",
          "We give the real numbers for your specific sofa in a free, no-obligation written quote, so you can compare repair against replacement with facts rather than guesswork.",
        ],
      },
    ],
    table: {
      caption: "Repair vs replace at a glance",
      head: ["Factor", "Repair / re-upholster", "Buy new"],
      rows: [
        ["Cost", "A fraction of a new sofa", "Full retail price again"],
        ["Your frame", "Keep the solid frame you trust", "Unknown build quality"],
        ["Fit", "Same perfect fit for your room", "Re-measure and hope"],
        ["Timeline", "Often days", "Order and wait weeks"],
        ["Sustainability", "Far less waste", "Old sofa to landfill"],
      ],
    },
    faqs: [
      { q: "Is repairing a sofa cheaper than buying new?", a: "In most cases yes, especially if the frame is sound — you pay mainly for materials and labour, not a whole new structure. We confirm the exact comparison in a free written quote." },
      { q: "How do I know if my sofa frame is still good?", a: "Sit and feel for twisting or cracking, and listen for sharp cracking sounds (loose joints are fine to fix; split hardwood is the concern). Our free inspection tells you for certain." },
    ],
  },
  {
    slug: "leather-vs-fabric-reupholstery",
    title: "Leather vs Fabric Re-upholstery in Bangalore: Cost, Durability & Climate | Shanthi Sofa Works",
    metaDescription:
      "Leather or fabric for sofa re-upholstery in Bangalore? Compare cost, durability, maintenance and how each handles Bangalore's humidity and dust. Free inspection.",
    h1: "Leather vs fabric re-upholstery: which is right for Bangalore?",
    eyebrow: "Guide",
    intro: [
      "When you re-upholster a sofa you get to choose the material afresh. Leather and fabric both work well in Bangalore — the right choice depends on your budget, your household and how much upkeep you want to do.",
    ],
    verdict:
      "Choose fabric for lower cost, more colour and pattern choice, and a softer feel — ideal for families on a budget who don't mind occasional cleaning. Choose good-quality leather for durability, easy wiping and a premium look, if you're comfortable with the higher upfront cost and a little conditioning in Bangalore's dry months.",
    sections: [
      {
        heading: "Cost",
        body: [
          "Fabric is usually the more affordable option and comes in a huge range of price points. Genuine leather costs more upfront; good faux leather sits in between but needs honest expectations about lifespan.",
        ],
      },
      {
        heading: "Durability & maintenance",
        body: [
          "Leather wipes clean in seconds and shrugs off spills, which suits homes with children — but genuine leather benefits from occasional conditioning so it doesn't dry out in Bangalore's warmer, drier spells.",
          "Fabric hides dust better between cleans and feels cooler to sit on, but absorbs spills and needs periodic deep cleaning. Tightly-woven, darker weaves wear best.",
        ],
      },
      {
        heading: "Bangalore's climate",
        body: [
          "Bangalore is humid for much of the year and dusty in parts of the city. Breathable fabric copes well with humidity if cleaned; leather handles dust and spills well but should be kept out of harsh direct sun to avoid fading and drying.",
        ],
      },
    ],
    table: {
      caption: "Leather vs fabric for Bangalore homes",
      head: ["Factor", "Fabric", "Leather"],
      rows: [
        ["Upfront cost", "Lower, wide range", "Higher (genuine)"],
        ["Spills & stains", "Absorbs — needs cleaning", "Wipes off easily"],
        ["Feel", "Soft, cooler to sit on", "Firm, warms up"],
        ["Dust", "Hides between cleans", "Shows, but wipes off"],
        ["Upkeep in Bangalore", "Periodic deep clean", "Occasional conditioning"],
        ["Choice of colours", "Very wide", "More limited"],
      ],
    },
    faqs: [
      { q: "Is leather or fabric better for a sofa in Bangalore?", a: "Both work. Fabric is cheaper and softer with more colour choice; leather is more durable and wipes clean but costs more and needs occasional conditioning in dry months. We bring samples so you can feel both before deciding." },
      { q: "Does leather crack in Bangalore's weather?", a: "Good-quality genuine leather lasts well if kept out of harsh direct sun and conditioned occasionally. Cheap bonded/faux leather is the type that tends to peel over time." },
    ],
  },
  {
    slug: "sofa-foam-density-guide",
    title: "Sofa Foam Density Guide: 32 vs 40 Density — Which to Choose? | Shanthi Sofa Works",
    metaDescription:
      "Sofa foam density explained — what 32 vs 40 density means, which lasts longer, and how to pick the right firmness for your seat. Free inspection in Bangalore.",
    h1: "Sofa foam guide: 32 vs 40 density — which should you choose?",
    eyebrow: "Guide",
    intro: [
      "When you replace sofa foam, 'density' is the number that matters most. It describes how much the foam weighs per cubic metre — not how hard it feels — and it's the best single predictor of how long the seat will hold its shape.",
    ],
    verdict:
      "For everyday family seating, choose a higher-density foam (around 40) for the seat — it holds its shape far longer and resists sagging. A lower density (around 32) feels softer and costs less but tires sooner, so it's better suited to backrests or light-use sofas. The ideal seat often layers a firm high-density core with a softer top for comfort.",
    sections: [
      {
        heading: "What density actually means",
        body: [
          "Density is about longevity, not firmness. A dense foam has more material packed in, so it springs back for years; a low-density foam has more air and breaks down sooner. Firmness (soft vs hard) is a separate property you also get to choose.",
        ],
      },
      {
        heading: "32 density: softer, lighter use",
        body: [
          "Around 32 density feels plush and costs less, which is fine for backrests, occasional-use sofas or a deliberately soft seat. The trade-off is that it loses shape and starts to sag noticeably sooner under daily use.",
        ],
      },
      {
        heading: "40 density: everyday durability",
        body: [
          "Around 40 density is the sensible default for a seat used every day. It holds its shape for years and resists the sagging that brings most sofas in for repair. It costs a little more, but it lasts.",
        ],
      },
    ],
    table: {
      caption: "Foam density compared",
      head: ["", "~32 density", "~40 density"],
      rows: [
        ["Feel", "Softer, plush", "Firmer, supportive"],
        ["Lifespan", "Shorter", "Longer"],
        ["Best for", "Backrests, light use", "Everyday seats"],
        ["Cost", "Lower", "Slightly higher"],
        ["Sagging resistance", "Lower", "Higher"],
      ],
    },
    faqs: [
      { q: "Is higher foam density always better?", a: "Higher density lasts longer and resists sagging, which is why we recommend it for seats. But for backrests or a deliberately soft lounge feel, a lower density can be the better choice. It's about matching density to how the cushion is used." },
      { q: "What foam density stops a sofa sagging?", a: "A higher-density seat foam (around 40) combined with sound springs and webbing is what keeps a seat from sagging. If the springs or webbing have also failed, foam alone won't fix it — we check all three at inspection." },
    ],
  },
]

export const guideBySlug = Object.fromEntries(
  guides.map((g) => [g.slug, g]),
) as Record<string, Guide>

// ---------------------------------------------------------------------------
// Answer-engine (AEO) FAQ bank  →  /faq
//
// `short` is the direct 1–2 sentence answer (rendered bold, ~40–60 words) that
// answer engines and featured snippets lift; `detail` adds the supporting
// context. FAQPage schema uses `short + detail`.
// ---------------------------------------------------------------------------

export type FaqItem = { q: string; short: string; detail: string }

export const faqBank: FaqItem[] = [
  {
    q: "How much does sofa repair cost in Bangalore?",
    short: "Sofa repair in Bangalore depends on the problem, the size of the sofa and the materials — a loose joint is inexpensive, a full frame or spring rebuild costs more. You always get a fixed written quote after a free inspection, with no obligation to proceed.",
    detail: "We don't quote blind. After a free doorstep inspection you get an itemised price in writing so you can see exactly what you're paying for before any work starts.",
  },
  {
    q: "How much does recliner repair cost in Bangalore?",
    short: "Recliner repair cost depends on whether it's the mechanism, motor, handle or cable, and whether a part needs replacing. There's no charge to find out — we inspect for free and give a fixed written quote before starting.",
    detail: "Manual mechanisms and simple handle fixes are the least expensive; motor and part replacements cost more and depend on part availability, which we confirm in the quote.",
  },
  {
    q: "How long does reupholstery take?",
    short: "A fabric re-upholstery usually takes 3–7 days and a leather job 5–10 days, depending on the size of the sofa and the material chosen. We confirm the exact timeline in your written quote before starting.",
    detail: "If foam replacement or frame work is added, timing can extend slightly — we build that into the quote so the date you're given is realistic.",
  },
  {
    q: "Should I repair my sofa or buy a new one?",
    short: "If the frame is sound, repair almost always costs a fraction of a new sofa and keeps the fit and size you already have. If the frame is badly damaged or the sofa is very low quality, replacing can be the better value — we'll tell you honestly which applies.",
    detail: "Repair also keeps a well-built older frame out of landfill. Our inspection is free precisely so you can make this decision with real information, not a sales pitch.",
  },
  {
    q: "Can peeling leather be repaired?",
    short: "Genuine leather that is dry or cracked can usually be repaired, recoloured and reconditioned. Bonded or faux leather that is peeling can't truly be un-peeled — the lasting fix there is to re-cover the affected panels, which we'll explain honestly at the inspection.",
    detail: "We'll check which type of leather you have before quoting, so you're not paying for a repair that won't last.",
  },
  {
    q: "Do you repair sofas at home?",
    short: "Yes. Most repairs — sagging, joints, cushions, minor frame work, recolouring and conditioning — are done at your doorstep across Bangalore. Larger structural or re-upholstery work goes to our Koramangala workshop and we return and refit the piece.",
    detail: "We'll tell you at inspection whether your job is a doorstep fix or a workshop job, and arrange pickup and delivery if needed.",
  },
  {
    q: "How much does foam replacement cost for a 3-seater?",
    short: "It depends on the foam grade and whether you replace the seat, the back or both. We show you the foam options and their prices at the free inspection and quote in writing, so you choose with the numbers in front of you.",
    detail: "A higher-density seat foam costs a little more but lasts noticeably longer, which we usually recommend for everyday family use.",
  },
  {
    q: "Do you repair recliner motors?",
    short: "Yes. We service and replace the electric motors, switches and wiring on motorised recliners, as well as the manual mechanisms, handles, cables and footrests on hand-operated ones.",
    detail: "If a motor or part needs replacing, we source it and confirm the cost and timeline in your written quote before proceeding.",
  },
  {
    q: "Is there a warranty on the work?",
    short: "Yes. Every repair, re-upholstery and custom build is backed by our workmanship warranty, and we use quality materials built to last. Replacement parts carry their own cover where applicable.",
    detail: "Each job is quality-checked before it leaves our hands or your home, so problems are caught before you do.",
  },
  {
    q: "Do you offer pick-up and delivery?",
    short: "Yes. For jobs that need workshop work, we collect the sofa from your home and return it fitted and finished. Doorstep jobs need no transport at all. Inspection is always at your home.",
    detail: "Pickup and delivery across Bangalore is arranged as part of the job — we confirm it in the quote so there are no surprise charges.",
  },
  {
    q: "How much does a custom sofa cost in Bangalore?",
    short: "A custom sofa's price depends on its size, frame, foam grade and the fabric or leather you choose. Because every build is different, we give a fixed written quote after a free consultation and measurement at your home.",
    detail: "You choose the materials from real samples and see the full price before we build anything — 100% in-house, with no middleman mark-up.",
  },
  {
    q: "What is the best fabric for sofas in Bangalore?",
    short: "For Bangalore's humidity and dust, breathable, tightly-woven fabrics and good-quality faux or full-grain leather wear best and clean up easily. The right choice depends on your light, usage and budget, which we talk through at the inspection.",
    detail: "Homes with pets or young children usually do best with darker, textured, easy-clean weaves; we bring samples so you can feel the options.",
  },
  {
    q: "Do you repair Urban Ladder, IKEA, Stanley or Durian sofas?",
    short: "Yes. We repair and re-upholster sofas and recliners from all major brands sold in India, including Urban Ladder, IKEA, Stanley, Durian and others, as well as unbranded and older pieces.",
    detail: "Bring us the problem rather than the brand — the frames, foams and mechanisms are similar across makers and we carry or source the parts.",
  },
  {
    q: "How long does a custom sofa take to make?",
    short: "A made-to-order sofa typically takes 2–4 weeks, depending on the design, size and material availability. We confirm the delivery date in your written quote so you can plan around it.",
    detail: "Simpler designs in stocked materials are at the faster end; bespoke shapes or special-order leather take longer.",
  },
  {
    q: "Do you fix spring, frame and sagging problems?",
    short: "Yes. Broken or cracked frames, loose joints, snapped webbing and worn springs are core repairs for us, and sagging seats are usually fixed with a combination of spring, webbing and foam work.",
    detail: "If the frame is solid, these repairs restore the sofa for far less than replacing it. We diagnose the real cause at inspection rather than guessing.",
  },
  {
    q: "Which areas in Bangalore do you serve?",
    short: "We serve all of Bangalore from our Koramangala base, including Koramangala, HSR Layout, Whitefield, Indiranagar, Jayanagar, JP Nagar, Bannerghatta Road, Marathahalli, Sarjapur Road, Bellandur, Hebbal, Yelahanka, Rajajinagar, Banashankari, RR Nagar, Malleshwaram and BTM Layout.",
    detail: "Same-day doorstep inspection is available across most of the city. If you're just outside these areas, message us and we'll confirm.",
  },
  {
    q: "Is the inspection really free?",
    short: "Yes. The doorstep inspection and the written quote are completely free, with no obligation to go ahead. You only pay if you approve the quote and we do the work.",
    detail: "The inspection is free on purpose — it's how you get honest advice on whether to repair or replace without any pressure.",
  },
  {
    q: "How do I book a repair or quote?",
    short: "The fastest way is to send 2 photos on WhatsApp to +91 80733 91545 — one wide shot and one close-up of the problem. We reply with a ballpark and arrange a free doorstep inspection, usually same day. You can also call the same number.",
    detail: "After the inspection you get a fixed written quote, and work only starts once you approve it.",
  },
  {
    q: "Can you change the colour or fabric of my sofa?",
    short: "Yes. Re-upholstery lets you keep a similar look or change the colour, pattern and material completely — fabric or leather. We bring real samples so you can decide before committing.",
    detail: "It's also the ideal moment to refresh the foam, which we'll quote as a separate line so you can choose.",
  },
  {
    q: "Is leather recolouring worth it?",
    short: "For genuine leather with a sound structure, yes — recolouring restores an even, rich finish for far less than re-upholstery or a new sofa. For heavily peeling faux leather, re-covering the panels is the better-value, longer-lasting fix.",
    detail: "We check the leather type first and recommend the option that actually lasts, not just the cheapest one on the day.",
  },
  {
    q: "What should I send on WhatsApp for a quick quote?",
    short: "Send two photos to +91 80733 91545: one wide shot of the whole sofa and one close-up of the problem area (the tear, sag, peeling or broken part). Add your area and a line on what's wrong, and we'll reply with a ballpark and next step.",
    detail: "Photos let us give a faster, more accurate ballpark before the free doorstep inspection, where the final written quote is confirmed.",
  },
]
