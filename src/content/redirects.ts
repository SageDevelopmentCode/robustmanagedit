/**
 * Old robustmanagedit.com URLs → new paths. Each key gets a static redirect stub at /<key>
 * (src/app/[legacy]/page.tsx). Derived from each collection's `legacyPath`.
 */
import { industries } from "./industries";
import { stories } from "./stories";
import { services } from "./services";

export const legacyRedirects: Record<string, string> = {
  ...Object.fromEntries(services.map((s) => [s.legacyPath.slice(1), `/services/${s.slug}`])),
  "all-services": "/services",
  ...Object.fromEntries(industries.map((i) => [i.legacyPath.slice(1), `/industries/${i.slug}`])),
  "all-our-industries": "/industries",
  // Old assessment landing pages → the step that explains the free assessment.
  "free-assessment": "/how-it-works#free-assessment",
  "free-assessment-1": "/how-it-works#free-assessment",
  "free-consultation": "/how-it-works#free-assessment",
  // Client stories (the index keeps its old URL, /client-stories).
  ...Object.fromEntries(stories.map((s) => [s.legacyPath.slice(1), `/client-stories/${s.slug}`])),
  "our-clients": "/client-stories",
  // Company pages (about-us keeps its old URL).
  "our-mission": "/about-us#mission",
  "our-values": "/about-us#values",
  "our-history": "/about-us#history",
  "our-team": "/about-us#team",
  jobs: "/about-us#careers",
  // Blog: /blog keeps its URL; old posts under /blog/blogs-for-you-1/ redirect via src/app/blog/blogs-for-you-1/.
  "content-resources": "/blog",
  events: "/blog",
  event: "/blog",
  // Old "expertise" pages → the service that covers them.
  "what-we-do": "/services",
  "all-expertise": "/services",
  "cloud-security": "/services/cloud-management",
  compliance: "/services/compliance",
  "endpoint-security": "/services/cybersecurity",
  "incident-response": "/services/cybersecurity",
  "vulnerability-management": "/services/security-monitoring",
  "security-monitoring": "/services/security-monitoring",
  siem: "/services/siem",
  // Old contact, scheduling and help-desk pages → the contact section.
  "contact-us": "/#contact",
  contactus: "/#contact",
  "talk-to-a-specialist": "/#contact",
  "discovery-call": "/#contact",
  appointment: "/#contact",
  livechat: "/#contact",
  referral: "/#contact",
  helpdesk: "/#contact",
  // Not redirected (no equivalent page): /cookie-policy and the old site builder's /web/login,
  // /web/reset_password and /website/info. They return the 404 page.
};

/**
 * Old two-segment URLs. Each has its own stub route under src/app/<first>/<second>/page.tsx
 * (old blog posts are handled separately from `legacySlug` in blog.ts).
 */
export const nestedLegacyRedirects = {
  "what-we-do/cybersecurity": "/services/cybersecurity",
  "helpdesk/customer-care-1": "/#contact",
} as const;
