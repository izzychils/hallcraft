/**
 * Single source of truth for the Hallcraft brand, company and contact details.
 * The footer, legal pages and metadata read from here so the identity stays
 * consistent across the site.
 */
export const site = {
  name: "Hallcraft",
  domain: "hallcraft.online",
  url: "https://www.hallcraft.online",
  tagline: "Event space design, planned to the centimetre",
  description:
    "Hallcraft is a floor plan studio for events: draw the room, seat the guests, check the spacing and share an exact plan with the venue and the team.",
  company: "Hallcraft", // "Ivents",
  companyLine: "Hallcraft", // "Hallcraft is a product of Ivents.",
  email: "hello@hallcraft.online",
  location: "Lagos, Nigeria",
  /** Official company registration number. Shown on /verify once filled in. */
  registrationNumber: "",
  lastUpdated: "27 December 2026",
} as const;
