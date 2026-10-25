/**
 * Structured data (JSON-LD) for James Whitaker Golf Coaching.
 *
 * Rendered into every page via `src/app/layout.tsx`.
 *
 * TRUTH POLICY — everything below is lifted from copy that is already
 * visible on the site. Nothing is asserted here that a visitor cannot read
 * on the page. Specifically:
 *
 * - "50+ European Tour professionals fitted" is NOT encoded. It is a
 *   marketing superlative with no schema.org property that carries it
 *   truthfully and no way to verify the count, so it is left out rather
 *   than restated in a machine-readable claim.
 * - No `aggregateRating` / `review`. The homepage carries three written
 *   testimonials, but turning those into a numeric aggregate rating would
 *   be a summary we invented.
 * - No `offers` with a `price`. The published pricing is internally
 *   inconsistent (the lessons table lists Custom Fitting as FREE while the
 *   Custom Fitting section lists per-bag fitting prices) and the online
 *   package pricing is flagged in the source as not yet confirmed. A
 *   machine-readable price would either be wrong or premature.
 * - No `openingHours`. The site only says he is "usually available during
 *   weekday evenings and weekends", which is not a schedule.
 * - The address is the one printed on the contact page (Oulton Hall
 *   Driving Range, Rothwell Ln, Oulton, Leeds LS26 8HN) — the venue where
 *   lessons are held, not a home address.
 */

const SITE_URL = "https://jwgolf.co.uk";
const PHONE = "+447810647976";

const services = [
  {
    "@type": "Service",
    "@id": `${SITE_URL}/#service-in-person-lessons`,
    name: "In-Person Lessons",
    serviceType: "In-Person Golf Coaching",
    description:
      "Trackman-powered one-to-one golf coaching at the Leeds facility, with indoor and outdoor hitting areas, high-speed video and ball tracking data.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "City", name: "Leeds" },
    url: `${SITE_URL}/lessons#inperson`,
  },
  {
    "@type": "Service",
    "@id": `${SITE_URL}/#service-online-coaching`,
    name: "Online Coaching",
    serviceType: "Online Golf Coaching",
    description:
      "Remote golf coaching sessions with swing video analysis, available from anywhere.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Place", name: "Worldwide" },
    url: `${SITE_URL}/lessons#online`,
  },
  {
    "@type": "Service",
    "@id": `${SITE_URL}/#service-custom-fitting`,
    name: "Custom Fitting",
    serviceType: "Golf Club Fitting",
    description:
      "Data-driven club fitting using Trackman-certified equipment analysis, covering driver, fairway woods, hybrids, irons, wedges and putter.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "City", name: "Leeds" },
    url: `${SITE_URL}/lessons#fitting`,
  },
  {
    "@type": "Service",
    "@id": `${SITE_URL}/#service-playing-lessons`,
    name: "Playing Lessons",
    serviceType: "On-Course Golf Coaching",
    description: "On-course playing lessons focused on course management.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "City", name: "Leeds" },
    url: `${SITE_URL}/lessons#playing`,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#james-whitaker`,
      name: "James Whitaker",
      jobTitle: "PGA Professional",
      description:
        "PGA Professional golf coach based in Leeds, Yorkshire. Certified by the Professional Golfers' Association. Teaches in person at the Leeds facility and online, and fits clubs using Trackman-certified equipment analysis.",
      image: `${SITE_URL}/images/coaching/james-portrait.jpg`,
      url: `${SITE_URL}/about`,
      telephone: PHONE,
      email: "james@jwgolf.co.uk",
      sameAs: ["https://www.instagram.com/jwhitaker_golf/"],
      worksFor: { "@id": `${SITE_URL}/#organization` },
      affiliation: {
        "@type": "Organization",
        name: "Titleist",
        description: "Titleist Ambassador and official fitting partner.",
      },
      knowsAbout: [
        "Golf Coaching",
        "Custom Club Fitting",
        "Online Golf Coaching",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: "Leeds & District Union Head Coach",
        occupationLocation: { "@type": "Place", name: "Leeds, Yorkshire" },
      },
    },
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "James Whitaker Golf Coaching",
      url: SITE_URL,
      description:
        "Golf coaching in Leeds and online with James Whitaker, PGA Professional. In-person lessons, online coaching, custom club fitting and playing lessons, using Trackman analysis at the Leeds facility.",
      image: `${SITE_URL}/images/brand.png`,
      logo: `${SITE_URL}/images/logo.png`,
      telephone: PHONE,
      email: "james@jwgolf.co.uk",
      priceRange: "££",
      founder: { "@id": `${SITE_URL}/#james-whitaker` },
      employee: { "@id": `${SITE_URL}/#james-whitaker` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rothwell Ln, Oulton",
        addressLocality: "Leeds",
        addressRegion: "Yorkshire",
        postalCode: "LS26 8HN",
        addressCountry: "GB",
      },
      areaServed: [
        { "@type": "City", name: "Leeds" },
        { "@type": "AdministrativeArea", name: "Yorkshire" },
      ],
      knowsAbout: [
        "Golf Coaching",
        "Custom Club Fitting",
        "Online Golf Coaching",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Coaching services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@id": service["@id"] },
        })),
      },
    },
    ...services.map((service) => ({ ...service, provider: { "@id": `${SITE_URL}/#organization` } })),
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
