/**
 * /about-us content.
 *
 * Source: the old robustmanagedit.com /our-mission and /our-values pages (Wayback snapshot 2024-11,
 * read 2026-11-28), tightened, plus verified facts from site.ts and the client stories.
 * Not used: the old /about-us, /our-team, /our-history and /jobs pages, which were mostly unedited
 * website-builder placeholder text (placeholder people, a placeholder timeline, a fake phone number).
 */
import { brand, TBD } from "./site";

export const mission = {
  title: "Our mission",
  lead: brand.mission,
  paragraphs: [
    "Having built businesses ourselves, we know the weight of responsibility owners feel to protect their data, their customers and their livelihoods. We refuse to let hackers and criminals endanger those dreams.",
    "That's why we handle your security so you can handle growth: fully managed threat detection, prevention, response and backup that neutralize risks. And we don't stop at threats. Our engineers become an extension of your team, proactively maintaining systems, fixing the technology problems that drain your time, and advising on how IT can move your goals forward.",
    "We only succeed when the local businesses we equip, defend and champion succeed.",
  ],
};

export const values: { name: string; body: string }[] = [
  { name: "Customer obsession", body: "We listen closely, understand your challenges and deliver security tailored to your needs, then look for what you'll need next." },
  { name: "Ethical conduct", body: "Integrity comes first. We're transparent, honest and accountable in every interaction, because trust is the whole job." },
  { name: "Teamwork", body: "We value different perspectives and work as one team, with each other and with you, to get better security outcomes." },
  { name: "Growth mindset", body: "We keep learning and improving our services, processes and skills so they stay current with the threats." },
  { name: "Autonomy", body: "Every engineer has the support and freedom to take initiative and make the right call for your environment." },
  { name: "Innovation", body: "We stay curious and try new approaches, so we stay ahead of emerging threats instead of reacting to them." },
  { name: "Responsiveness", body: "In security, speed matters. We communicate proactively and act fast when you need us." },
];

/** Verified milestones only. */
export const history: { year: string; event: string }[] = [
  { year: String(brand.founded), event: "RJ Computers founded in Whittier to bring dependable IT to Southern California small businesses." },
  { year: String(brand.incorporated), event: `Incorporated as ${brand.legalName}.` },
  { year: "2002", event: "Mitchell Laboratories moves to a full maintenance contract, the start of a relationship that leads to DoD and CMMC compliance." },
  { year: "2006", event: "Spiritt moves from break-fix to managed IT, later adding HIPAA compliance and secure remote work." },
  { year: TBD("year"), event: TBD("when the Robust Managed IT name was introduced") },
];

/** /about-us page copy. */
export const aboutPage = {
  h1: "A local IT partner for Southern California since 1989.",
  lead: `${brand.legalName} has kept small businesses and non-profits running for more than three decades, from our office in Whittier. Today we do it as ${brand.name}: managed IT, cybersecurity and compliance from engineers you can call by name.`,
  valuesTitle: "What we stand for.",
  historyTitle: "Our history.",
  teamTitle: "Engineers you can call by name.",
  officeTitle: "Where to find us.",
  officeLead: "Our engineers work from Whittier and come onsite across the region. Remote support reaches you wherever you are.",
  careersTitle: "Careers",
  careersLead: "We're always glad to hear from engineers and IT professionals who care about small businesses. Send us your résumé and tell us what you'd like to work on.",
  ogSubtitle: "Managed IT, cybersecurity and compliance from Whittier, CA.",
  ctaTitle: "Work with a team that's been here since 1989. It starts with a free assessment.",
  seoTitle: "About Us: Whittier IT Since 1989",
  metaDescription:
    "Robust Managed IT (RJ Computer Networks, Inc.) has provided managed IT and cybersecurity to Southern California organizations from Whittier since 1989.",
};
