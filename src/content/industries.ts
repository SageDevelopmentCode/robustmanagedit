/**
 * Industry pages content: one entry per page at /industries/<slug>.
 *
 * Source: the old robustmanagedit.com industry pages (/our-industries-*, /all-our-industries,
 * Wayback snapshot 2026-04, read 2026-11-28), tightened. Proof comes only from real clients
 * and the case-study facts in site.ts (Mitchell Laboratories: DoD requirements, client since 2002;
 * Spiritt: HIPAA, client since 2006; American Baptist Churches: 30+ years). No invented statistics.
 * Named compliance frameworks beyond HIPAA and DoD requirements stay TBD until the business confirms them.
 * Add an industry here and its page, menu item, footer link, legacy redirect and share image appear.
 */
import type { ServiceSlug } from "./services";
import { images, TBD } from "./site";

export type IndustrySlug = "manufacturing" | "nonprofit" | "medical" | "financial";

type Img = (typeof images)[keyof typeof images];

export type IndustryDetail = {
  slug: IndustrySlug;
  name: string;
  /** Who the page is for, e.g. "Manufacturers" (JSON-LD audienceType, section titles). */
  audience: string;
  /** What a reader calls their own organization ("practice", "firm"), used in headings. */
  orgNoun: string;
  /** Page H1: contains the primary search phrase. */
  h1: string;
  /** One-line promise for tiles, menus and the hero sub-headline. */
  headline: string;
  intro: string;
  /** Contact form topic preselected on this page (must match helpOptions in site.ts). */
  help: string;
  risks: { title: string; body: string }[];
  capabilities: { title: string; body: string }[];
  compliance: { title: string; body: string }[];
  /** Visible placeholder in the compliance section until the business confirms named frameworks. */
  complianceTbd?: string;
  /** Service pages that apply (shown as linked cards). */
  services: ServiceSlug[];
  /** Testimonial org shown as proof (must exist in testimonials). */
  proofOrg: string;
  proofNote?: string;
  proofImage: Img;
  faqs: { q: string; a: string }[];
  image: Img;
  legacyPath: string;
  /** Page part of the <title> (≤ 39 chars; the layout appends " | Robust Managed IT"). */
  seoTitle: string;
  /** 120–160 characters: industry, place, differentiator. */
  metaDescription: string;
};

export const industries: IndustryDetail[] = [
  {
    slug: "manufacturing",
    orgNoun: "business",
    name: "Manufacturing",
    audience: "Manufacturers",
    h1: "IT and cybersecurity for manufacturers",
    headline: "Protect your IP, your supply chain and the line.",
    intro:
      "Connected machines and IIoT devices widen the attack surface, and a ransomware hit doesn't just lock files; it stops production. We protect your designs, your supply chain and your plant-floor systems, with engineers in Whittier and 24/7 support.",
    help: "Cybersecurity & monitoring",
    risks: [
      { title: "Ransomware that stops production", body: "Industrial systems and connected devices give attackers more ways in. One infected machine can halt the line, not just lock files." },
      { title: "Theft of designs and processes", body: "Product designs and proprietary processes are valuable intellectual property, and a target for theft and industrial espionage." },
      { title: "Supply-chain compromise", body: "The digital handoffs between you, your partners and your vendors can carry an attack from their network into yours." },
      { title: "Phishing and social engineering", body: "Human error remains a major risk. One convincing email can hand an attacker the credentials to your whole network." },
    ],
    capabilities: [
      { title: "Intellectual property protection", body: "Security controls that safeguard product designs and proprietary processes from theft and industrial espionage." },
      { title: "Supply chain security", body: "We secure the digital interactions between you, your partners and your vendors, so their weak spot doesn't become yours." },
      { title: "Smart manufacturing security", body: "Secured IoT devices, access controls and monitoring for anomalous activity across your interconnected systems." },
      { title: "Compliance controls", body: "The cybersecurity controls and ongoing monitoring your industry regulations and customers require." },
      { title: "Incident response and continuity", body: "An incident response plan and business continuity planning, so operations recover quickly after an attack or system failure." },
      { title: "Employee training", body: "Practical training that helps your team recognize phishing and social engineering before anyone clicks." },
    ],
    compliance: [
      {
        title: "Department of Defense requirements",
        body: "We've helped manufacturers meet DoD security requirements, including Mitchell Laboratories, a client since 2002: stricter controls, two-factor authentication, secure site-to-site VPNs and security awareness training.",
      },
      {
        title: "CMMC",
        body: "Since the Cybersecurity Maturity Model Certification was introduced in 2019, we've helped Mitchell Laboratories protect devices that handle Controlled Unclassified Information (CUI), with two-factor authentication and security awareness training.",
      },
      {
        title: "Industry and customer standards",
        body: "Many manufacturers must meet industry regulations and their customers' security requirements. We put the controls in place and monitor them so you stay compliant.",
      },
    ],
    complianceTbd: TBD("confirm whether to also name NIST SP 800-171"),
    services: ["cybersecurity", "security-monitoring", "compliance"],
    proofOrg: "Mitchell Laboratories",
    proofNote: "Client since 2002 · DoD requirements",
    proofImage: images.engineer,
    faqs: [
      {
        q: "Why would attackers target a manufacturer?",
        a: "Manufacturers hold valuable designs and processes, and downtime is expensive. That makes them attractive for theft and for ransomware: attackers know a stopped line puts pressure on you to pay.",
      },
      {
        q: "Can you help us meet Department of Defense and CMMC requirements?",
        a: "Yes. We helped Mitchell Laboratories, a manufacturer and client since 2002, meet DoD requirements and, from 2019, CMMC controls for devices handling CUI: two-factor authentication, secure site-to-site VPNs and security awareness training.",
      },
      {
        q: "How do you secure connected machines and IoT devices?",
        a: "We secure the devices, control who and what can reach them, and monitor for anomalous activity, so a problem is caught before it spreads to the rest of your network.",
      },
      {
        q: "What happens if we're hit by ransomware?",
        a: "We follow your incident response plan: contain the attack, restore systems and data from tested backups, and get production running again as quickly as possible. Then we close the gap so it can't happen twice.",
      },
      {
        q: "Is support available outside business hours?",
        a: "Yes. Support and monitoring run 24/7, and our Whittier-based engineers come onsite across Greater Los Angeles and Orange County when the job needs hands.",
      },
    ],
    image: images.factory,
    legacyPath: "/our-industries-manufacturing",
    seoTitle: "IT & Cybersecurity for Manufacturers",
    metaDescription:
      "Managed IT and cybersecurity for Southern California manufacturers: IP protection, supply-chain security, DoD requirements and 24/7 support since 1989.",
  },
  {
    slug: "nonprofit",
    orgNoun: "organization",
    name: "Non-profit",
    audience: "Non-profits",
    h1: "IT and cybersecurity for non-profits",
    headline: "Enterprise-grade protection on a non-profit budget.",
    intro:
      "Donor records, client data and funder requirements, often with no in-house IT department. We become that department, with affordable, scalable protection, so you can stay focused on your mission.",
    help: "Managed IT / help desk",
    risks: [
      { title: "Donor and client data exposure", body: "Donor records and client information are exactly what attackers sell. A breach costs you data and the trust your fundraising depends on." },
      { title: "No dedicated IT staff", body: "Without an IT team, updates slip, backups go untested and warning signs go unnoticed until something breaks." },
      { title: "Phishing aimed at staff and volunteers", body: "Shared accounts and a changing roster of staff and volunteers make stolen passwords easy to use and hard to spot." },
      { title: "Downtime that interrupts services", body: "When your systems go down, the programs and services you deliver slow down with them." },
    ],
    capabilities: [
      { title: "Donor data protection", body: "We keep donor and client information confidential, protecting the trust your fundraising depends on." },
      { title: "Secure access controls", body: "Multi-factor authentication and role-based access, so only authorized staff and volunteers reach sensitive data." },
      { title: "Secure communication", body: "Encryption and secure protocols for internal and external email and file sharing." },
      { title: "Threat detection and prevention", body: "Proactive detection that identifies and stops threats before they compromise your data." },
      { title: "Incident response and data recovery", body: "Swift response and recovery from tested backups, minimizing downtime for the people you serve." },
      { title: "Regular security audits", body: "Scheduled assessments that find weaknesses early, so they're fixed before someone else finds them." },
    ],
    compliance: [
      {
        title: "HIPAA",
        body: "Non-profits that handle health information must protect it under HIPAA. We guided Spiritt, a social-services non-profit and client since 2006, through risk assessments, audits, encryption and access controls.",
      },
      {
        title: "Funder and regulatory standards",
        body: "Depending on your programs, regulators and funders may set their own data requirements. We help you understand what applies and meet it, protecting you from legal and financial consequences.",
      },
    ],
    services: ["managed-it", "cloud-management", "backup-recovery"],
    proofOrg: "American Baptist Churches",
    proofNote: "Client for 30+ years",
    proofImage: images.meeting,
    faqs: [
      {
        q: "We can't afford a full IT department. How does this work?",
        a: "You get our team for one predictable monthly price instead of surprise break-fix bills. Spiritt moved from break-fix repairs to a structured maintenance contract with us in 2006 for exactly that reason.",
      },
      {
        q: "Can you secure access for staff and volunteers?",
        a: "Yes. We set up multi-factor authentication and role-based access, so each person reaches only what they need.",
      },
      {
        q: "Do you help non-profits with HIPAA?",
        a: "Yes. We've guided Spiritt, a social-services non-profit, through HIPAA risk assessments, compliance audits, encryption, access controls and privacy policies.",
      },
      {
        q: "Can our team work securely from other offices or from home?",
        a: "Yes. We set up secure VPN access and manage devices remotely, including the ability to disable a lost device. Spiritt's team connects securely across its corporate and satellite offices.",
      },
      {
        q: "Is support available 24/7?",
        a: "Yes. Our help desk and monitoring run 24/7, and our engineers in Whittier come onsite across Greater Los Angeles and Orange County when needed.",
      },
    ],
    image: images.nonprofit,
    legacyPath: "/our-industries-non-profit",
    seoTitle: "IT & Cybersecurity for Non-profits",
    metaDescription:
      "Managed IT and cybersecurity for Southern California non-profits: donor data protection, HIPAA support, secure access and 24/7 help at a predictable cost.",
  },
  {
    slug: "medical",
    orgNoun: "practice",
    name: "Medical",
    audience: "Medical practices",
    h1: "IT and cybersecurity for medical practices",
    headline: "HIPAA-ready IT so you can focus on patients.",
    intro:
      "Small practices hold the same sensitive records as hospitals, without a hospital's security team. We put HIPAA safeguards in place, protect patient data and keep your systems running, with affordable security sized for small healthcare providers.",
    help: "Compliance (HIPAA, DoD, etc.)",
    risks: [
      { title: "Patient record breaches", body: "Health records are valuable to attackers, and a breach exposes both your patients and your practice." },
      { title: "HIPAA violations and fines", body: "Unprotected electronic health records, weak access controls or missing policies can turn one incident into a compliance problem." },
      { title: "Downtime that cancels appointments", body: "When your systems are down, scheduling, records and care slow to a stop." },
      { title: "Phishing aimed at front-desk staff", body: "Busy staff handle a constant stream of email, and human error is one of the most common causes of accidental breaches." },
    ],
    capabilities: [
      { title: "HIPAA safeguards", body: "Controls that protect the confidentiality and integrity of electronic health records, as HIPAA requires." },
      { title: "Patient data security", body: "Robust protection that keeps patient information away from unauthorized access, preserving your patients' privacy and trust." },
      { title: "Secure communication", body: "Encryption and secure protocols for email, file transfers and other communications that carry patient information." },
      { title: "Threat detection and prevention", body: "Proactive detection that identifies and stops threats before they compromise patient data." },
      { title: "Incident response and data recovery", body: "Swift response and data recovery that minimize downtime and keep care running." },
      { title: "Staff training", body: "Security best practices for clinicians and front-desk staff, reducing the risk of accidental breaches." },
    ],
    compliance: [
      {
        title: "HIPAA",
        body: "We implement the safeguards HIPAA expects for electronic health records, including access controls and encryption, backed by risk assessments and audits.",
      },
      {
        title: "Policies, training and documentation",
        body: "Security and privacy policies that fit your practice, training so your staff follows them, and the records to show what you've done.",
      },
      {
        title: "Incident response obligations",
        body: "A plan made in advance, so a security incident is handled quickly while still meeting your regulatory obligations.",
      },
    ],
    services: ["compliance", "cybersecurity", "backup-recovery"],
    proofOrg: "Spiritt",
    proofNote: "HIPAA compliance · client since 2006",
    proofImage: images.nonprofit,
    faqs: [
      {
        q: "Can you help our practice become HIPAA compliant?",
        a: "Yes. We assess where you stand, then put safeguards, policies and training in place. We've guided clients such as Spiritt, a social-services non-profit, through HIPAA risk assessments, audits, encryption and access controls.",
      },
      {
        q: "We're a small practice. Is strong security affordable?",
        a: "Yes. Our security is affordable and scalable, tailored to the needs of small healthcare providers, so you get advanced protection without paying for what you don't need.",
      },
      {
        q: "How do you protect email and files that contain patient information?",
        a: "With encryption and secure communication protocols for email and file transfers, so patient information can't be intercepted or read by the wrong people.",
      },
      {
        q: "What happens if our systems go down?",
        a: "We respond fast and restore systems and data from tested backups, so appointments and care continue with minimal disruption. Support runs 24/7.",
      },
      {
        q: "Where do we start?",
        a: "With a free assessment. We review your systems and security and show you where you stand on HIPAA before you commit to anything.",
      },
    ],
    image: images.medical,
    legacyPath: "/our-industries-medical",
    seoTitle: "HIPAA-Ready IT for Medical Practices",
    metaDescription:
      "HIPAA-ready IT and cybersecurity for Southern California medical practices: patient data protection, secure email, staff training and 24/7 support.",
  },
  {
    slug: "financial",
    orgNoun: "firm",
    name: "Financial & CPA",
    audience: "CPAs and accounting firms",
    h1: "IT and cybersecurity for CPAs and accounting firms",
    headline: "Client confidentiality, locked down.",
    intro:
      "Accounting firms and CPAs are trusted with the data attackers want most. We protect financial records and confidential client information, secure the way you share them, and help you meet the regulations your firm works under.",
    help: "Cybersecurity & monitoring",
    risks: [
      { title: "Wire fraud and email compromise", body: "Attackers impersonate clients, partners and vendors by email to redirect payments or steal credentials." },
      { title: "Client data theft", body: "Financial records, tax documents and client identities are high-value targets for theft and resale." },
      { title: "Regulatory penalties", body: "A breach of client data can bring legal and financial consequences on top of the damage to trust." },
      { title: "Tax-season downtime", body: "An outage during your busiest weeks costs billable hours and puts client deadlines at risk." },
    ],
    capabilities: [
      { title: "Data security and privacy", body: "Encryption, access controls and secure storage for financial records and confidential client information." },
      { title: "Secure communication", body: "Protected email and file transfers, so client documents can't be intercepted or read by the wrong people." },
      { title: "Threat detection and prevention", body: "Advanced detection that spots and stops threats, especially around transactions and sensitive financial data." },
      { title: "Secure cloud", body: "Flexible cloud access for your team, with client files protected from unauthorized access." },
      { title: "Incident response and continuity", body: "Fast, effective response to an incident and business continuity plans that keep your firm working." },
      { title: "Staff training", body: "Training that helps your team spot phishing and social engineering aimed at accountants and their clients." },
    ],
    compliance: [
      {
        title: "Client confidentiality",
        body: "Encryption, access controls and secure storage that protect client information from unauthorized access and help you meet your confidentiality obligations.",
      },
      {
        title: "Financial regulations",
        body: "Financial professionals work in a highly regulated environment. We help you understand the requirements that apply to your firm and put the controls, monitoring and documentation in place to meet them.",
      },
    ],
    complianceTbd: TBD("confirm named frameworks to list for CPAs, e.g. FTC Safeguards Rule, IRS Publication 4557"),
    services: ["cybersecurity", "siem", "cloud-management"],
    proofOrg: "Slome Capital, Inc.",
    proofImage: images.serverTech,
    faqs: [
      {
        q: "Why are accounting firms targeted?",
        a: "Because you hold exactly what attackers want: financial records, tax data and client identities, plus a path to payments. Smaller firms are often easier to break into than large institutions.",
      },
      {
        q: "How do you protect client files we share by email?",
        a: "We secure email and file transfers with encryption and secure communication protocols, so client documents can't be intercepted or read by the wrong people.",
      },
      {
        q: "Can we use the cloud without exposing client data?",
        a: "Yes. As a Microsoft Certified Partner, we set up and secure Microsoft 365 and other cloud services with encryption and role-based access, so your team gets flexible access without opening new doors.",
      },
      {
        q: "Can you keep us running during tax season?",
        a: "That's when it matters most. Proactive monitoring catches problems early, and our help desk is available 24/7 when something does go wrong.",
      },
      {
        q: "Which regulations do you help with?",
        a: "We help you understand the confidentiality and financial compliance requirements that apply to your firm, then implement the controls and documentation to meet them. It starts with a free assessment.",
      },
    ],
    image: images.finance,
    legacyPath: "/our-industries-financials",
    seoTitle: "IT & Cybersecurity for CPAs & Finance",
    metaDescription:
      "IT and cybersecurity for Southern California CPAs and accounting firms: client data protection, secure email, threat detection and 24/7 support since 1989.",
  },
];

/** "Manufacturers" → "manufacturers", keeping acronyms like "CPAs" intact (for use mid-sentence). */
export const audienceInSentence = (ind: IndustryDetail) => ind.audience.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase());

export const industryBySlug = Object.fromEntries(industries.map((i) => [i.slug, i])) as Record<IndustrySlug, IndustryDetail>;

/** Industry photo by slug (tiles, proof images on service pages). */
export const industryImages = Object.fromEntries(industries.map((i) => [i.slug, i.image])) as Record<IndustrySlug, Img>;

/** /industries overview page copy. */
export const industriesOverview = {
  h1: "IT and cybersecurity built for your industry.",
  lead: "Each industry is attacked differently and answers to different rules. We secure yours for the threats and regulations it actually faces, with local engineers in Whittier and 24/7 support.",
  tilesTitle: "The industries we protect.",
  tilesLead: "Select an industry to see the risks, the protection and the compliance work that apply to it.",
  rowsTitle: "What we do for each industry.",
  seoTitle: "IT & Cybersecurity by Industry",
  metaDescription:
    "Managed IT and cybersecurity for Southern California manufacturers, non-profits, medical practices and CPAs. HIPAA and DoD experience, 24/7 support.",
};
