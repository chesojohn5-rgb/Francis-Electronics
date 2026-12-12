export const pageLinks = [
  { id: "home", label: "Home", href: "index.html" },
  { id: "about", label: "About", href: "about.html" },
  { id: "services", label: "Services", href: "services.html" },
  { id: "contact", label: "Contact", href: "contact.html" },
] as const;

export type PageId = (typeof pageLinks)[number]["id"];
