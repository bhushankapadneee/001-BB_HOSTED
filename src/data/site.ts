export const site = {
  name: "Botbruz",
  tagline: "Robotics Engineered for the Real World",
  description: "One robotics ecosystem for experiences, education and practical building.",
  contactHref: "/contact",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "RoboArena", href: "/roboarena" },
  { label: "EduTech", href: "/edutech" },
  { label: "Store", href: "/store" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Careers", href: "/careers" },
];

export const footerLinks = {
  social: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
  pages: [...nav, { label: "Contact", href: "/contact" }, { label: "Privacy", href: "/privacy-policy" }],
};
