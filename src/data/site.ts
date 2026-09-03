export const site = {
  name: "Botbruz",
  tagline: "Robotics Engineered for the Real World",
  description: "One robotics ecosystem for experiences, education and practical building.",
  contactHref: "/contact",
};

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/roboarena",
    children: [
      { label: "RoboArena", href: "/roboarena", description: "Robotics experiences & events" },
      { label: "EduTech", href: "/edutech", description: "Robotics, coding & AI education" },
      { label: "Automation Solutions", href: "/automation-solutions", description: "Custom robotics & process automation" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Careers", href: "/careers" },
];

const flatNavLinks: NavChild[] = nav.flatMap((item) =>
  item.children ? item.children : [{ label: item.label, href: item.href }],
);

export const footerLinks = {
  social: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
  pages: [...flatNavLinks, { label: "Contact", href: "/contact" }, { label: "Privacy", href: "/privacy-policy" }],
};
