/** Site navigation, derived from the content files so menus never drift from the pages. */
import { industries } from "./industries";
import { services } from "./services";

export type MenuItem = { label: string; body?: string; href: string };

export const megaMenu: Record<"services" | "industries", MenuItem[]> = {
  services: [
    ...services.map((s) => ({ label: s.name, body: s.summary, href: `/services/${s.slug}` })),
    { label: "All services", body: "Every service, grouped by Protect, Manage and Comply.", href: "/services" },
  ],
  industries: [
    ...industries.map((i) => ({ label: i.name, body: i.headline, href: `/industries/${i.slug}` })),
    { label: "All industries", body: "How we protect each industry we serve, side by side.", href: "/industries" },
  ],
};

export const primaryLinks: ({ label: string; menu: "services" | "industries" } | { label: string; href: string })[] = [
  { label: "Services", menu: "services" },
  { label: "Industries", menu: "industries" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Results", href: "/client-stories" },
  { label: "Company", href: "/about-us" },
];
