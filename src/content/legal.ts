/**
 * Privacy policy, terms of use and accessibility statement.
 *
 * DRAFTS FOR LEGAL REVIEW. Written in plain language from what the site actually does (checked
 * 2026-11-28): no cookies, no analytics or ad tracking, fonts self-hosted, and the contact form only
 * opens the visitor's own email app. If you add analytics, cookies, a form backend, chat or any
 * third-party embed, update the privacy policy before launch.
 */
import type { Block } from "./blog";
import { brand, contact, TBD } from "./site";

export type LegalDoc = {
  slug: "privacy-policy" | "terms-of-use" | "accessibility";
  /** Short name for the footer and breadcrumbs. */
  label: string;
  h1: string;
  intro: string;
  /** Shown as "Last updated". */
  updated: string;
  blocks: Block[];
  seoTitle: string;
  metaDescription: string;
};

const p = (text: string): Block => ({ type: "p", text });
const h2 = (text: string, id?: string): Block => ({ type: "h2", text, ...(id ? { id } : {}) });
const ul = (...items: string[]): Block => ({ type: "ul", items });

const who = `${brand.legalName}, doing business as ${brand.name}`;
const reach = `email ${contact.email}, call ${contact.phone}, or write to us at ${contact.street}, ${contact.city}, ${contact.region} ${contact.postal}`;
const effective = TBD("effective date at launch");

export const legalDocs: LegalDoc[] = [
  {
    slug: "privacy-policy",
    label: "Privacy policy",
    h1: "Privacy policy",
    intro: `How ${brand.name} handles personal information on this website. In short: we only get what you choose to send us, and we don't track you.`,
    updated: effective,
    blocks: [
      h2("Who we are"),
      p(`This website is run by ${who} ("we", "us"), ${contact.street}, ${contact.city}, ${contact.region} ${contact.postal}. Questions about this policy: ${reach}.`),
      h2("What we collect"),
      p("We only receive personal information you choose to give us:"),
      ul(
        "When you use the contact form: your name, company, email, phone number, the topic you pick and your message. The form doesn't send anything by itself. It opens your own email app with the message filled in, and we receive it only if you send that email.",
        "When you email or call us: the details you share and your contact information.",
      ),
      p(`We don't collect anything automatically. This website sets no cookies and uses no analytics, advertising or tracking tools. Like any website, the company that hosts it (${TBD("hosting provider")}) may keep standard server logs, such as IP addresses, browser type and pages requested, to keep the site running and secure.`),
      h2("How we use it"),
      ul(
        "To answer your questions and schedule assessments or support.",
        "To provide services you ask us for, and to send you information about them.",
        "To keep business records and meet legal obligations.",
      ),
      h2("Who we share it with"),
      p("We don't sell your personal information, and we don't share it for advertising. We share it only with providers that help us run our business, such as our email and website hosting providers, and only as needed for them to do that work. We may also disclose information when the law requires it or to protect our rights and the safety of others."),
      h2("Client data"),
      p("When we manage IT systems for clients, the data we handle on their behalf is governed by our service agreement with that client, not by this policy."),
      h2("How long we keep it"),
      p("We keep inquiry emails and contact details only as long as we need them to respond, provide services and keep business records."),
      h2("How we protect it"),
      p("We take reasonable measures to protect the information we receive. No system is perfectly secure, so please don't send passwords or other highly sensitive data through email."),
      h2("Your California privacy rights"),
      p("If you live in California, you may have the right to know what personal information we have about you, to ask us to correct or delete it, and to opt out of its sale or sharing (we don't sell or share it). You won't be treated differently for using these rights."),
      p(`To make a request, ${reach}. We'll confirm your request and may need to verify who you are before acting on it.`),
      h2("Cookies", "cookies"),
      p("This website doesn't use cookies, analytics or tracking pixels. If that changes, we'll update this policy first."),
      h2("Children"),
      p("This website is for businesses and organizations. It isn't directed to children under 16, and we don't knowingly collect their personal information."),
      h2("Links to other sites"),
      p("Our site links to other services, such as LinkedIn, Instagram and Google Maps. Their own privacy policies apply when you visit them."),
      h2("Changes to this policy"),
      p("We may update this policy. The date at the top shows when it last changed."),
    ],
    seoTitle: "Privacy Policy",
    metaDescription:
      "How Robust Managed IT (RJ Computer Networks, Inc.) handles personal information on this website. No cookies, no tracking, and California privacy rights.",
  },
  {
    slug: "terms-of-use",
    label: "Terms of use",
    h1: "Terms of use",
    intro: `The terms for using the ${brand.name} website. Our IT and security services are covered by separate written agreements.`,
    updated: effective,
    blocks: [
      h2("Using this site"),
      p(`This website is run by ${who}. By using it, you agree to these terms. If you don't agree, please don't use the site.`),
      h2("Information only"),
      p("The content on this site, including blog posts, FAQs and guides, is general information about IT and cybersecurity. It isn't professional, legal or compliance advice for your situation, and reading it doesn't create a client relationship. Our services are provided only under a written agreement."),
      h2("Our content"),
      p(`The ${brand.name} and ${brand.legalName} names, our logo and the content of this site belong to us or the people who licensed them to us. You're welcome to share links to our pages. Please don't copy, republish or use our content or logo for commercial purposes without our written permission.`),
      h2("Acceptable use"),
      p("Please don't try to break into, overload or disrupt the site, scan it for vulnerabilities without our written permission, or use it for anything unlawful."),
      h2("Links to other sites"),
      p("We link to other websites for convenience. We don't control them and aren't responsible for their content or practices."),
      h2("No warranties"),
      p("We work to keep this site accurate and available, but it's provided \"as is\". We don't guarantee that it's error-free, complete or always available."),
      h2("Limitation of liability"),
      p("To the extent the law allows, we aren't liable for any damages arising from your use of this website or from relying on its content."),
      h2("Governing law"),
      p("These terms are governed by the laws of the State of California."),
      h2("Changes"),
      p("We may update these terms. The date at the top shows when they last changed."),
      h2("Contact"),
      p(`Questions about these terms: ${reach}.`),
    ],
    seoTitle: "Terms of Use",
    metaDescription:
      "Terms for using the Robust Managed IT website: information only, our content and logo, acceptable use, links, warranties and California governing law.",
  },
  {
    slug: "accessibility",
    label: "Accessibility",
    h1: "Accessibility statement",
    intro: `We want everyone to be able to use the ${brand.name} website, including people who use assistive technology.`,
    updated: effective,
    blocks: [
      h2("Our standard"),
      p("We built this site to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. That includes:"),
      ul(
        "Full keyboard navigation, a \"skip to content\" link and a clearly visible focus outline.",
        "Text and controls with sufficient color contrast.",
        "Headings in a logical order, labeled forms and descriptive link text.",
        "Text descriptions for meaningful images.",
        "Buttons and links large enough to tap on touch screens.",
        "Animations that stop when your device is set to reduce motion, and pause when they're off screen.",
      ),
      h2("Known limitations"),
      p("We've checked the site with keyboard navigation and at phone and desktop sizes, but some content may not yet be fully accessible. The contact form opens your own email app to send your message; if that doesn't work for you, you can always reach us by phone or email instead."),
      h2("Tell us about a problem"),
      p(`If anything on this site is hard to use, or you need information in a different format, ${reach}. We'll work with you to get you what you need.`),
    ],
    seoTitle: "Accessibility Statement",
    metaDescription:
      "Robust Managed IT's accessibility statement: the WCAG 2.2 AA standard this website is built to, known limitations, and how to report a problem to us.",
  },
];

export const legalBySlug = Object.fromEntries(legalDocs.map((d) => [d.slug, d])) as Record<LegalDoc["slug"], LegalDoc>;
