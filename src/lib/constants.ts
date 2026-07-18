export const SITE = {
  name: "Kynehouse",
  agentName: "Alexis Kyne",
  tagline: "Considered guidance for exceptional property",
  description: "A boutique real estate advisory for buyers, sellers, and investors who expect more than a listing search — considered strategy, discreet representation, and results that speak for themselves.",
  url: "https://www.kynehouse.com",
  city: "Charleston, SC",
  phone: "+1 (843) 555-0142",
  phoneHref: "tel:+18435550142",
  whatsappHref: "https://wa.me/18435550142",
  email: "hello@kynehouse.com",
  address: "142 East Bay Street, Charleston, SC 29401",
  social: {
    instagram: "https://instagram.com/kynehouse",
    linkedin: "https://linkedin.com/company/kynehouse",
  },
} as const;

export type NavItem = { label: string; href: string; description?: string; };
export const NAV_ITEMS: NavItem[] = [
  { label: "Properties", href: "/properties", description: "Browse current listings" },
  { label: "Services", href: "/services", description: "Buying, selling & advisory" },
  { label: "Portfolio", href: "/portfolio", description: "Selected transactions" },
  { label: "About", href: "/about", description: "Our story & approach" },
  { label: "Journal", href: "/blog", description: "Market insight & guides" },
];
export const FOOTER_LINKS = {
  explore: [
    { label: "Properties", href: "/properties" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Services", href: "/services" },
    { label: "Journal", href: "/blog" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
};