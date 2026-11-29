/**
 * Client stories (case studies) at /client-stories/<slug>.
 *
 * Source: the old robustmanagedit.com /client-stories, /mitchell-laboratories and /spiritt pages
 * (Wayback snapshot 2024-11, read 2026-11-28), tightened. Every year, number and technology below
 * comes from those pages. Testimonial quotes come from `testimonials` in site.ts.
 */
import type { IndustrySlug } from "./industries";
import type { ServiceSlug } from "./services";

export type Story = {
  slug: string;
  client: string;
  /** Matches `testimonials[].org` in site.ts. */
  testimonialOrg: string;
  industry: IndustrySlug;
  /** Short industry label, e.g. "Non-profit · Social services". */
  industryLabel: string;
  since: number;
  title: string;
  summary: string;
  /** At-a-glance facts. */
  facts: { label: string; value: string }[];
  outcomes: string[];
  sections: { heading: string; paragraphs: string[] }[];
  timeline: { year: string; event: string }[];
  services: ServiceSlug[];
  legacyPath: string;
  seoTitle: string;
  metaDescription: string;
};

export const stories: Story[] = [
  {
    slug: "mitchell-laboratories",
    client: "Mitchell Laboratories",
    testimonialOrg: "Mitchell Laboratories",
    industry: "manufacturing",
    industryLabel: "Manufacturing",
    since: 2002,
    title: "From website hosting to Department of Defense-ready security",
    summary:
      "Strategic IT upgrades enabled Mitchell Laboratories to meet Department of Defense requirements, strengthen cybersecurity and support significant growth.",
    facts: [
      { label: "Industry", value: "Manufacturing" },
      { label: "Client since", value: "2002 (website hosting before that)" },
      { label: "Size", value: "About 60 employees, including 35 warehouse staff with email" },
      { label: "Compliance", value: "Department of Defense requirements, CMMC (from 2019)" },
    ],
    outcomes: [
      "Met Department of Defense and CMMC requirements",
      "Secure site-to-site VPNs connecting new locations",
      "Two-factor authentication and security awareness training for remote work",
      "SIEM, zero-trust applications and dual internet providers",
    ],
    sections: [
      {
        heading: "Background",
        paragraphs: [
          "Mitchell Laboratories, a manufacturer with only 10 management employees at the time, first came to us for website hosting before 2002. As their work with the Department of Defense grew, their IT infrastructure and security had to grow with it.",
        ],
      },
      {
        heading: "The challenge",
        paragraphs: [
          "Mitchell Laboratories started out on break-fix support. As their relationship with the Department of Defense deepened, regulatory requirements rose and they needed stronger security, without interrupting the operations the business depends on.",
        ],
      },
      {
        heading: "What we did",
        paragraphs: [
          "We started with the basics: replacing their firewall and setting up email. In 2002 they moved to a full maintenance contract covering onsite support, antivirus protection and server maintenance. Over the following years we guided them through on-premise servers, hosted Exchange and stricter security protocols.",
          "As they expanded, we connected new sites with site-to-site VPNs and improved internal communication with LAN messaging. In 2015 we introduced virtualization, reducing their reliance on physical servers and adding redundancy with fail-over servers. A hosted VoIP phone system followed in 2017.",
          "In 2019, with the introduction of the Cybersecurity Maturity Model Certification (CMMC), Mitchell Laboratories needed to protect devices handling Controlled Unclassified Information (CUI). We put the required controls in place, including two-factor authentication and security awareness training for employees.",
          "When the pandemic sent employees home in 2020, VPNs and two-factor authentication kept access to company resources secure, and training helped the team handle the new risks of remote work. In 2021 we added dual internet providers (dual WAN), Security Information and Event Management (SIEM) and zero-trust applications.",
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Mitchell Laboratories met the Department of Defense's requirements and government regulations, positioning them for contracts and sustained growth. They've grown to about 60 employees, and our work has kept downtime low and security strong as they expanded.",
        ],
      },
    ],
    timeline: [
      { year: "Before 2002", event: "Website hosting, firewall replacement and email setup" },
      { year: "2002", event: "Full maintenance contract: onsite support, antivirus and servers" },
      { year: "2015", event: "Virtualization and fail-over servers; new sites joined by site-to-site VPN" },
      { year: "2017", event: "Hosted VoIP phone system" },
      { year: "2019", event: "CMMC controls for CUI devices: two-factor authentication and training" },
      { year: "2020", event: "Secure remote work with VPNs and two-factor authentication" },
      { year: "2021", event: "Dual WAN, SIEM and zero-trust applications" },
    ],
    services: ["compliance", "managed-it", "siem"],
    legacyPath: "/mitchell-laboratories",
    seoTitle: "Mitchell Laboratories: DoD & CMMC IT",
    metaDescription:
      "How Mitchell Laboratories, a client since 2002, met Department of Defense and CMMC requirements with managed IT and cybersecurity from our Whittier team.",
  },
  {
    slug: "spiritt",
    client: "Spiritt",
    testimonialOrg: "Spiritt",
    industry: "nonprofit",
    industryLabel: "Non-profit · Social services",
    since: 2006,
    title: "HIPAA compliance and secure remote work for a growing non-profit",
    summary:
      "A proactive IT strategy moved Spiritt from break-fix repairs to managed IT, with HIPAA compliance, stronger security and remote work that kept their services running.",
    facts: [
      { label: "Industry", value: "Non-profit social services" },
      { label: "Client since", value: "September 2006" },
      { label: "Compliance", value: "HIPAA" },
      { label: "Locations", value: "Corporate and satellite offices" },
    ],
    outcomes: [
      "HIPAA risk assessments and compliance audits",
      "Encryption, access controls and privacy policies",
      "Office 365 for secure collaboration",
      "Secure VPN access and remote device management",
    ],
    sections: [
      {
        heading: "Background",
        paragraphs: [
          "Spiritt is a non-profit providing social services and support to people facing challenges such as depression and family issues. With no internal IT department, they relied on break-fix repairs and basic antivirus. As they grew and regulations evolved, they needed an IT strategy that supported their mission.",
        ],
      },
      {
        heading: "The challenge",
        paragraphs: [
          "Spiritt had no dedicated IT team and outdated infrastructure. Entrusted with sensitive client information, they had to comply with HIPAA on a lean budget. The move to remote work during the COVID-19 pandemic made strong security even more urgent.",
        ],
      },
      {
        heading: "What we did",
        paragraphs: [
          "In September 2006 we replaced ad-hoc repairs with a structured maintenance contract: proactive IT management, regular server upgrades and network maintenance, with predictable costs.",
          "We guided Spiritt through HIPAA compliance with risk assessments and compliance audits, then implemented access controls, data encryption and privacy policies. We moved them to Office 365 so remote staff could collaborate without giving up data integrity or confidentiality.",
          "We encrypted laptops with BitLocker and routed data centrally to hybrid servers, so sensitive information stays protected even if a device is lost or stolen. VPN connectivity and remote device management let staff work securely from any location, and we can disable a device remotely if it's at risk.",
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Spiritt's security, productivity and efficiency improved, and HIPAA compliance strengthened the trust of their clients and stakeholders. The move to remote work during the pandemic was seamless, so their services continued without disruption. Cost-effective IT lets them put more of their resources into their mission as they expand across multiple locations.",
        ],
      },
    ],
    timeline: [
      { year: "Before 2006", event: "Break-fix repairs and basic antivirus, no IT staff" },
      { year: "2006", event: "Structured maintenance contract: proactive management, predictable costs" },
      { year: "HIPAA", event: "Risk assessments, audits, encryption, access controls and privacy policies" },
      { year: "Remote work", event: "Office 365, BitLocker, VPN access and remote device management" },
    ],
    services: ["compliance", "managed-it", "cloud-management"],
    legacyPath: "/spiritt",
    seoTitle: "Spiritt: HIPAA IT for a Non-profit",
    metaDescription:
      "How Spiritt, a social-services non-profit and client since 2006, achieved HIPAA compliance and secure remote work with managed IT from our Whittier team.",
  },
];

export const storyBySlug = Object.fromEntries(stories.map((s) => [s.slug, s])) as Record<string, Story>;

/** /client-stories index copy. */
export const clientStoriesPage = {
  h1: "Client stories: decades of keeping organizations running.",
  lead: "Long relationships are the proof. Some of our clients have trusted us for more than 20 and 30 years, through every upgrade, audit and emergency.",
  storiesTitle: "Case studies",
  quotesTitle: "In our clients' words.",
  clientsLabel: "Organizations we support include",
  ctaEyebrow: "Your story next",
  ctaTitle: "Every long relationship started with a free assessment.",
  seoTitle: "Client Stories & IT Case Studies",
  metaDescription:
    "Case studies and testimonials from Southern California clients: DoD and CMMC compliance for a manufacturer, HIPAA for a non-profit, and 30+ year relationships.",
};
