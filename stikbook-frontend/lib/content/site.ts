export const SITE = {
  name: "Stikbook",
  legalName: "Stikbook Inc.",
  url: "https://stikbook.com",
  email: "info@stikbook.com",
  supportEmail: "info@stikbook.com",
  safetyEmail: "info@stikbook.com",
  legalEmail: "info@stikbook.com",
  phone: "+1 647-685-7779",
  headquarters: "Toronto, Canada",
  tagline: "Empowering Creators and Connecting Communities",
  foundedYear: 2020,
} as const;

export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/stikbookinc/", handle: "@stikbookinc" },
  { label: "LinkedIn", href: "https://ca.linkedin.com/company/stikbook", handle: "Stikbook Inc." },
] as const;

export const NAV = [
  { label: "Download", href: "/download" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
] as const;

export const FOOTER_NAV = [
  {
    heading: "Product",
    links: [
      { label: "Download", href: "/download" },
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Safety", href: "/safety" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: SITE.email, href: `mailto:${SITE.email}` },
      { label: SITE.phone, href: `tel:${SITE.phone.replace(/[^+\\d]/g, "")}` },
      { label: "Press", href: `mailto:${SITE.legalEmail}` },
    ],
  },
] as const;
