/**
 * How it works: the engagement steps (used on the homepage, service pages and /how-it-works)
 * and the day-to-day protection cycle after onboarding.
 *
 * Source: the old robustmanagedit.com homepage "Get started now" block and the /free-assessment
 * and /free-consultation pages (Wayback snapshot 2026-04, read 2026-11-28), tightened.
 * Left out on purpose: the old "nearly 99% of networks" claim (unverifiable) and any onboarding
 * timelines or contract terms, which the business hasn't confirmed.
 */

export type Step = {
  /** Anchor on /how-it-works, e.g. /how-it-works#free-assessment. */
  id: string;
  step: string;
  tagline: string;
  /** One-sentence summary (homepage and service pages). */
  body: string;
  /** Concrete points shown on /how-it-works. */
  details: string[];
};

export const steps: Step[] = [
  {
    id: "free-assessment",
    step: "Free assessment",
    tagline: "Know where you stand.",
    body: "We review your current security and IT setup and show you your vulnerabilities, at no cost.",
    details: [
      "Are your systems protected from hackers, viruses and internal breaches?",
      "Are your backups set up so you could be running again fast after a disaster?",
      "Are you exposed to fines or lawsuits under data-breach and compliance rules?",
      "Could cloud services lower your IT costs and make remote work easier?",
      "Are your systems running at the speed and performance they should?",
    ],
  },
  {
    id: "onboarding",
    step: "Onboarding",
    tagline: "Your security, your way.",
    body: "A welcome call, a needs review, and a tailored security plan built around your business.",
    details: [
      "A welcome call to meet the team that will support you",
      "A review of your systems, users, risks and the compliance rules that apply to you",
      "A tailored security plan, so you know what we'll do and why before we start",
    ],
  },
  {
    id: "integration",
    step: "Integration",
    tagline: "Seamless security, zero hassle.",
    body: "We roll out tools and protections with simple training resources for your team.",
    details: [
      "Protections rolled out across your devices, accounts, network and cloud",
      "Settings customized to how your organization actually works",
      "Simple training resources, so your team knows what's changed and how to stay safe",
    ],
  },
  {
    id: "ongoing-support",
    step: "Ongoing support",
    tagline: "Always guarded, always ready.",
    body: "24/7 support and monitoring, regular check-ins and automated security reports, plus a real person when you call.",
    details: [
      "Help desk and monitoring 24/7, with a real person when you call",
      "Remote fixes first, and onsite visits across Greater Los Angeles and Orange County when the job needs hands",
      "Regular check-ins to plan upgrades, budgets and changes with you",
      "Automated reports with your security metrics",
    ],
  },
];

/** What happens every day after onboarding. */
export const lifecycle = [
  { id: "assess", name: "Assess", body: "A free risk assessment maps your systems, users and vulnerabilities, and what compliance applies to you." },
  { id: "protect", name: "Protect", body: "We harden endpoints, identity, email, network and cloud, and put tested backups in place." },
  { id: "monitor", name: "Monitor", body: "Continuous monitoring and SIEM watch for threats while proactive maintenance prevents downtime." },
  { id: "respond", name: "Respond", body: "When something happens, our local team contains it fast, remotely or onsite, following your incident plan." },
  { id: "recover", name: "Recover", body: "We restore systems and data from verified backups, then close the gap so it can't happen twice." },
];

/** /how-it-works page copy. */
export const howItWorksPage = {
  h1: "Managed IT onboarding, from first call to fully protected.",
  lead: "Four steps take you from a free assessment to 24/7 support and monitoring. No surprises: you see where you stand and what we'll do before anything changes.",
  stepsTitle: "Four steps to fully protected.",
  cycleTitle: "Then we keep you protected, every day.",
  cycleLead: "Once you're onboarded, the work doesn't stop. This is the cycle our team runs for you, around the clock.",
  faqTitle: "Getting started, answered.",
  ctaTitle: "Step one is a free 30–60 minute assessment. See where you stand before you decide anything.",
  /** Link from the homepage and service-page process sections. */
  moreLabel: "See how it works",
  /** Share image text (/og/how-it-works.png). */
  ogTitle: "From first call to fully protected.",
  ogSubtitle: "Four steps from a free assessment to 24/7 support and monitoring.",
  seoTitle: "How Our Managed IT Onboarding Works",
  metaDescription:
    "How managed IT with us works: a free assessment, onboarding, integration and 24/7 support for Southern California organizations. Local engineers since 1989.",
};
