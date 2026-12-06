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
 * - No `offers` with a `price`, and no `priceRange`. The site publishes no
 *   lesson, fitting or package prices at all — every booking goes to Acuity
 *   or Skillest, where the real prices live. Custom fitting is free of
 *   charge, so any numeric or tiered price here would be wrong. (The
 *   `priceRange` field this file used to carry was removed on 28 Oct 2026
 *   for that reason.)
 * - No `openingHours`. The site only says he is "usually available during
 *   weekday evenings and weekends", which is not a schedule.
 * - The address is the one printed on the contact page (Oulton Hall
 *   Driving Range, Rothwell Ln, Oulton, Leeds LS26 8HN) — the venue where
 *   lessons are held, not a home address.
 * - "Titleist Ambassador" and "Leeds & District Union Head Coach" were
 *   removed from this schema on 27 Oct 2026. The ambassador claim is
 *   unconfirmed (current vs historical — STATUS.md open item 2) and the
 *   Leeds & District role is a past appointment, so neither is encoded
 *   as a current credential here.
 * - `worksFor` now points at Oulton Hall Academy, which is where the
 *   coaching, fitting and events actually happen.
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
    "@id": `${SITE_URL}/#service-custom-fitting-page`,
    name: "Custom Fitting",
    serviceType: "Golf Club Fitting",
    description:
      "A 30-minute TrackMan custom fitting at Oulton Hall Academy, Leeds, free of charge, covering length, lie, loft, shaft flex and weight, and grip — matched to the golfer's own swing.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "City", name: "Leeds" },
    url: `${SITE_URL}/custom-fitting`,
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
        "PGA Professional golf coach based in Leeds, Yorkshire, Head of Academy at Oulton Hall Academy. Coaches one-to-one lessons in person at the Leeds facility, online coaching from anywhere, and club fitting using TrackMan-certified equipment analysis.",
      image: `${SITE_URL}/images/profile/james-profile-square.jpg`,
      url: `${SITE_URL}/about`,
      telephone: PHONE,
      email: "james@jwgolf.co.uk",
      sameAs: ["https://www.instagram.com/jwhitaker_golf/"],
      worksFor: { "@id": `${SITE_URL}/#organization` },
      knowsAbout: [
        "Golf Coaching",
        "Custom Club Fitting",
        "Online Golf Coaching",
      ],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#oulton-hall-academy`,
      name: "Oulton Hall Academy",
      description:
        "Golf coaching academy in Leeds, Yorkshire — the venue where James Whitaker teaches, fits clubs and runs events.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rothwell Ln, Oulton",
        addressLocality: "Leeds",
        addressRegion: "Yorkshire",
        postalCode: "LS26 8HN",
        addressCountry: "GB",
      },
    },
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "James Whitaker Golf Coaching",
      url: SITE_URL,
      description:
        "Golf coaching in Leeds and online with James Whitaker, PGA Professional. In-person lessons, online coaching, custom club fitting and playing lessons, using TrackMan analysis at Oulton Hall Academy, Leeds.",
      image: `${SITE_URL}/images/brand.png`,
      logo: `${SITE_URL}/images/logo.png`,
      telephone: PHONE,
      email: "james@jwgolf.co.uk",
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
