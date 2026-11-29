/**
 * Blog posts recovered from the old robustmanagedit.com blog (/blog/blogs-for-you-1/*, Wayback
 * snapshots 2024-11 and 2025-01, authors and dates from the archived Atom feed and post pages,
 * read 2026-11-28).
 *
 * Light cleanup only: the authors' words, dates and "RJ Computers" mentions are kept as written.
 * Removed: the keyword-stuffed services paragraph pasted at the end of every post, duplicate
 * sign-offs and inline phone/email lines (each page ends with the contact section instead), the
 * repeated in-body title and byline, and the "- " pseudo-bullets (now real lists).
 * Cover images were not archived, so posts are text-only with generated share cards.
 */
import { team } from "./site";

/** `id` makes a heading linkable (e.g. /privacy-policy#cookies). */
export type Block = { type: "h2" | "h3" | "p"; text: string; id?: string } | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  /** Old path segment under /blog/blogs-for-you-1/ (redirects to /blog/<slug>). */
  legacySlug: string;
  title: string;
  /** Optional line under the H1 (the post's own original heading). */
  subtitle?: string;
  /** ISO date the post was published on the old site. */
  date: string;
  /** Must match a name in `team` (site.ts). */
  author: string;
  excerpt: string;
  blocks: Block[];
  /** Optional source link the author cited. */
  source?: { label: string; href: string };
  /** Page part of the <title> (≤ 39 chars). */
  seoTitle: string;
  /** 120–160 characters. */
  metaDescription: string;
};

const p = (text: string): Block => ({ type: "p", text });
const h2 = (text: string): Block => ({ type: "h2", text });
const h3 = (text: string): Block => ({ type: "h3", text });
const ul = (...items: string[]): Block => ({ type: "ul", items });

/** Newest first. */
export const posts: Post[] = [
  {
    slug: "palisades-la-fires-and-cybersecurity",
    legacySlug: "palisades-la-fires-and-cybersecurity-5",
    title: "Palisades/LA Fires and Cybersecurity",
    date: "2025-01-10",
    author: "Rodelio Cecilia",
    excerpt:
      "Disasters like the LA wildfires don't just test our physical resilience; they test our digital resilience too. Here's how businesses can prepare.",
    blocks: [
      p("I want to take a moment to acknowledge the devastating impact of the recent fires on our community. To those who have been affected, whether you've lost a home, a business, or are simply grappling with the uncertainty of it all, my heart goes out to you."),
      p("As a Southern California business, we're proud to be part of this resilient community, and we're here to help however we can. Whether it's offering IT support, resources, or simply standing in solidarity, we're committed to rebuilding stronger together."),
      p("Stay safe, and don't hesitate to reach out if you need assistance."),
      p("Last week, I couldn't ignore the news about the wildfires spreading across Los Angeles. The footage of homes and businesses under threat hit close to home, both literally and figuratively. Living and working in Southern California, I've seen how disasters like these don't just challenge our physical resilience; they test our digital resilience too."),
      p("As someone running an MSP company, I often think about how businesses prepare for the unexpected. And let's be real: we all hope disasters, whether wildfires or cyberattacks, won't happen to us. But hope isn't a plan."),
      p("When fires or any natural disasters strike, the first thing on everyone's mind is safety, as it should be. But as the dust settles, businesses often realize the ripple effects extend far beyond what they anticipated. Power outages, damaged hardware, lost data, and disrupted communication can bring operations to a grinding halt."),
      p("That's why disaster preparedness isn't just about evacuation plans and fireproof safes. It's about protecting your digital lifeline too."),
      h2("How wildfires highlight digital vulnerabilities"),
      p("Disasters like wildfires don't just damage buildings; they expose weaknesses in IT infrastructure. Think about it: when power lines go down or your office is inaccessible, what happens to your data? What happens if a cybercriminal takes advantage of the chaos to launch a phishing attack disguised as disaster relief?"),
      p("I've seen businesses lose weeks, or months, of progress because they didn't have a proper backup system. It's heartbreaking to watch a company struggle because they thought \"it won't happen to us.\""),
      h2("Cybersecurity isn't optional in a crisis"),
      p("During times of chaos, cybercriminals thrive. They prey on distraction, stress, and the flood of information we're all trying to process. I've seen fake donation links, phishing emails claiming to be from disaster relief organizations, and even ransomware attacks spike during and after disasters."),
      p("This is why I always tell clients that cybersecurity isn't just a \"nice-to-have.\" It's a critical part of keeping your business running, even when the world feels like it's on fire, literally or figuratively."),
      h2("How we help businesses prepare"),
      p("At RJ Computers, we've made it our mission to help SoCal businesses protect themselves against both physical and digital threats. Here are a few ways we can help:"),
      ul(
        "Cloud backups: so your data is safe and accessible, even if your office isn't.",
        "Disaster recovery plans: tailored to your business, ensuring minimal downtime.",
        "Cybersecurity measures: from firewalls to phishing prevention, we've got you covered.",
        "Remote work solutions: so your team can keep things running, no matter where they are.",
      ),
      h2("Take the first step"),
      p("No one wants to think about the worst-case scenario. But if the recent fires have taught me anything, it's that being prepared is the best way to protect what matters most."),
      p("If you're wondering how prepared your business is for the unexpected, give us a call. Whether it's reviewing your backup strategy or strengthening your cybersecurity, we're here to help."),
      p("Let's make sure your business can withstand anything: fires, floods, or even the latest ransomware attack."),
    ],
    seoTitle: "LA Wildfires and Business Cybersecurity",
    metaDescription:
      "After the Palisades and LA fires: why disasters test your digital resilience, how scammers exploit chaos, and how Southern California businesses can prepare.",
  },
  {
    slug: "what-the-la-court-cyberattack-taught-us-about-business-cybersecurity-essential-tips-for-protection",
    legacySlug: "what-the-la-court-cyberattack-taught-us-about-business-cybersecurity-essential-tips-for-protection-4",
    title: "What the LA Court Cyberattack Taught Us About Business Cybersecurity: Essential Tips for Protection",
    date: "2024-07-29",
    author: "Julius Cecilia",
    excerpt:
      "A ransomware attack brought the largest trial court in the U.S. to a halt. Seven practical ways to protect your business and personal data.",
    blocks: [
      p("Witnessing the largest trial court in the U.S., which oversees crucial legal processes for millions, being brought to a halt due to a cyberattack underscores the pressing need for robust cybersecurity measures."),
      p("The attack on the Superior Court, which affected all 36 courthouses and disrupted everything from jury duty to case management, highlights just how vulnerable our digital world is. Despite assurances that no data was compromised, the disruption serves as a crucial reminder for businesses and individuals alike to be prepared for such threats."),
      p("Here's a personal perspective on how you can protect your business and personal data from ransomware attacks:"),
      h2("1. Back up your data regularly"),
      p("Regular backups are essential. I ensure that both my business and personal data are frequently backed up and stored securely. This involves using encrypted backups stored in a separate location from your primary systems, such as a secure cloud service and an offline hard drive. Regular backups can be a lifesaver in the event of a ransomware attack."),
      h2("2. Stay informed and educated"),
      p("Keeping up to date with the latest cybersecurity threats and trends is a priority for me. I also make sure my team and loved ones are educated about recognizing phishing attempts and avoiding suspicious links. Awareness and knowledge are key defenses against cyber threats."),
      h2("3. Update systems and software"),
      p("Always keep your systems and software updated with the latest security patches. While it may seem cumbersome, ensuring your software is up to date is a vital step in protecting against vulnerabilities that ransomware could exploit."),
      h2("4. Use strong passwords and multi-factor authentication"),
      p("Employ strong, unique passwords for all accounts and enable multi-factor authentication (MFA) wherever possible. This added layer of security makes it significantly harder for cybercriminals to gain unauthorized access."),
      h2("5. Implement comprehensive cybersecurity policies"),
      p("At RJ Computers, we adhere to detailed cybersecurity policies that cover regular updates and response procedures for potential threats. Having a solid plan in place ensures that everyone knows how to handle a security incident effectively."),
      h2("6. Develop an incident response plan"),
      p("A well-defined incident response plan is crucial. This plan outlines the steps to take if an attack occurs, including immediate actions and communication strategies. Proper planning can greatly mitigate the impact of a cyberattack."),
      h2("7. Consult with cybersecurity experts"),
      p("Cybersecurity is a complex field, and consulting with experts can provide valuable insights. I regularly work with cybersecurity professionals to ensure we are employing the best practices and tools to safeguard our data and systems."),
      p("The recent ransomware attack on the Los Angeles County Superior Court is a stark reminder that no one is immune from cyber threats. By implementing these measures, you can better protect your personal and business data from the escalating threat of ransomware."),
      p("During times like these, it's crucial for us to support each other and share knowledge to strengthen cybersecurity resilience."),
    ],
    source: { label: "Los Angeles Times", href: "https://www.latimes.com/california/story/2024-07-22/la-county-court-ransomware" },
    seoTitle: "LA Court Ransomware: 7 Protection Tips",
    metaDescription:
      "The LA County Superior Court ransomware attack shut down 36 courthouses. Seven practical steps to protect your business and personal data from ransomware.",
  },
  {
    slug: "patelco-credit-union-s-recent-cybersecurity-incident-and-steps-to-protect-yourself",
    legacySlug: "patelco-credit-union-s-recent-cybersecurity-incident-and-steps-to-protect-yourself-3",
    title: "Patelco Credit Union's Recent Cybersecurity Incident and Steps to Protect Yourself",
    date: "2024-07-08",
    author: "Julius Cecilia",
    excerpt:
      "A ransomware attack forced Patelco Credit Union to shut down banking systems. What they did right, and practical steps to protect yourself.",
    blocks: [
      p("Hearing about Patelco Credit Union's recent ransomware attack hit close to home. Like many of you, I trust my financial security to a credit union, relying on them not just for banking services, but for protecting my personal information. The breach of trust from a cyberattack is deeply concerning. It's not just about inconveniences like restricted access; it's about trusting these institutions to keep our assets and data safe."),
      h2("The attack on Patelco"),
      p("On June 29, 2024, Patelco experienced a cybersecurity incident that was confirmed to be a ransomware attack. This malicious type of cyberattack involves hackers illegally entering a company's network, blocking access to critical parts, and demanding a ransom to restore access and resolve the damage caused."),
      p("This incident underscores the vulnerabilities we face in our increasingly digital world. The attack led Patelco to proactively shut down some day-to-day banking systems to contain and remediate the issue. Despite these measures, members can still access their funds via ATMs, certain payment apps, checks, and debit and credit cards. Branches and the call center remain open and operational during regular hours, although access to individual account details has been limited for security reasons."),
      p("I commend Patelco for their swift response in taking proactive steps to mitigate the attack's impact. By shutting down affected systems and engaging forensic experts to investigate and recover, they have demonstrated a commitment to protecting their members' interests and restoring trust."),
      h2("Practical steps for protection"),
      p("In reflecting on the incident, it appears Patelco followed several best practices that we often recommend to our clients:"),
      ul(
        "Shutting down affected systems: Patelco proactively shut down some day-to-day banking systems to contain the incident, which is a crucial step in preventing further damage.",
        "Engaging forensic experts: they promptly engaged forensic experts to investigate and recover from the attack, ensuring a thorough understanding of the breach and taking steps to prevent future incidents.",
      ),
      p("However, cybersecurity is an ongoing challenge, and it's essential for organizations to continuously review and strengthen their defenses. While specific details of Patelco's adherence to all recommended practices aren't disclosed publicly, their actions align with the proactive measures necessary in responding to such incidents."),
      p("In light of Patelco's experience, here are practical steps for individuals and businesses to enhance cybersecurity:"),
      ul(
        "Regular backups: ensure critical data is regularly backed up and stored securely to minimize the impact of ransomware attacks.",
        "Strong passwords and MFA: use strong, unique passwords and enable multi-factor authentication (MFA) where possible for added security.",
        "Stay updated: keep all software up to date with the latest security patches to prevent vulnerabilities.",
        "Employee training: educate employees about cybersecurity best practices, such as recognizing phishing attempts.",
        "Incident response plan: develop and practice a plan to respond swiftly to cybersecurity incidents.",
      ),
      p("During times like these, it's crucial for us to support each other and share knowledge to strengthen cybersecurity resilience."),
    ],
    seoTitle: "Patelco Ransomware: Steps to Stay Safe",
    metaDescription:
      "What the Patelco Credit Union ransomware attack teaches us: how they contained it, and practical steps individuals and businesses can take to stay safe.",
  },
  {
    slug: "from-one-parent-to-another-lessons-from-the-lausd-data-breach",
    legacySlug: "from-one-parent-to-another-lessons-from-the-lausd-data-breach-2",
    title: "From One Parent to Another: Lessons from the LAUSD Data Breach",
    date: "2024-07-02",
    author: "Rodelio Cecilia",
    excerpt:
      "The LAUSD data breach exposed records of students, teachers and parents. A parent's take, and five lessons every small business should act on.",
    blocks: [
      p("As a parent of two kids, their education and safety are paramount to me. That's why the recent data breach at the Los Angeles Unified School District (LAUSD) hits so close to home. It underscores the urgent need for robust cybersecurity measures to protect the sensitive information of our children and their educators. As the CEO and Founder of RJ Computers, a managed service provider dedicated to serving small businesses in Southern California, I'm passionate about helping organizations safeguard their data and operations."),
      h2("The LAUSD data breach: what happened?"),
      p("In late May, LAUSD confirmed a breach that compromised names, addresses, financials, grades, performance scores, disability information, discipline details, and parent information. The threat actor, Sp1d3r, offered the database for sale on a dark web forum for $1,000, claiming to have 11GB of stolen sensitive data, including 26 million student records, more than 24,000 teacher records, and data from around 500 staff members."),
      p("Despite LAUSD's ongoing investigation revealing no evidence of compromised systems or networks, the investigation into the scope and extent of the data impacted is still ongoing. The district is cooperating with the FBI, CISA, and related vendors as they work to understand and mitigate the breach."),
      h2("The growing threat to education and small businesses"),
      p("As a parent, it's terrifying to think about such sensitive information being exposed. But this incident is part of a troubling trend. Cybercriminals are increasingly targeting school districts, with 108 cybersecurity incidents reported in 2023, up from 45 the previous year. The same threat actor responsible for the LAUSD breach has been linked to other significant attacks on organizations like Ticketmaster, Santander Bank, and Advance Auto Parts, exploiting unguarded accounts and lax security measures."),
      h2("Key takeaways for small businesses"),
      p("As an MSP, RJ Computers is committed to helping small businesses learn from these high-profile breaches and implement effective cybersecurity strategies. Here are the critical lessons every small business should take to heart:"),
      h3("Implement multi-factor authentication (MFA)"),
      ul(
        "MFA is a fundamental component of a zero-trust security framework. It significantly reduces the risk of unauthorized access by requiring users to provide two or more verification factors.",
        "Ensure your cloud partners and service providers enforce MFA. If they don't, take the initiative to enact it yourself.",
      ),
      h3("Prioritize your data hygiene"),
      ul("Regularly update and patch your systems to protect against vulnerabilities.", "Conduct frequent security assessments to identify and address potential weaknesses."),
      h3("Educate and train your team"),
      ul(
        "Cybersecurity is not just about technology; it's about people. Ensure your employees are aware of common threats and know how to respond.",
        "Regular training sessions and phishing simulations can help keep security top of mind.",
      ),
      h3("Invest in your security solutions"),
      ul(
        "Advanced threat detection and response solutions can help identify and mitigate threats before they cause significant damage.",
        "Consider partnering with an MSP to benefit from their expertise and comprehensive security services.",
      ),
      h3("Have an incident response plan"),
      ul(
        "An effective incident response plan can minimize the impact of a breach. It should outline steps for identifying, containing, and eradicating threats and include communication strategies for informing stakeholders.",
        "Regularly test and update your plan to ensure it remains effective.",
      ),
      h2("Our commitment at RJ Computers"),
      p("At RJ Computers, we understand the challenges small businesses face in the ever-evolving landscape of cybersecurity. We offer tailored managed IT and cybersecurity services to help protect your business from threats like the one experienced by LAUSD. Our proactive approach includes daily monitoring, regular security assessments, and detailed incident response planning to ensure your operations remain secure."),
      p("The LAUSD data breach is a stark reminder of the vulnerabilities that exist in our increasingly digital world. By taking proactive steps to enhance cybersecurity, small businesses can protect their sensitive data and maintain the trust of their customers. At RJ Computers, we are dedicated to providing the expertise and support you need to navigate these challenges and secure your future."),
    ],
    seoTitle: "Lessons from the LAUSD Data Breach",
    metaDescription:
      "A parent and IT business owner on the LAUSD data breach: what happened, why schools and small businesses are targets, and five lessons to protect your data.",
  },
  {
    slug: "car-dealerships-face-extended-outage-after-second-cyber-incident",
    legacySlug: "car-dealerships-face-extended-outage-after-second-cyber-incident-1",
    title: "Car Dealerships Face Extended Outage After Second Cyber Incident",
    subtitle: "Protect your business: lessons from the CDK Global cyber incident.",
    date: "2024-06-10",
    author: "Rodelio Cecilia",
    excerpt:
      "A second cyber incident extended the CDK Global outage for 15,000 dealerships. What small businesses can learn about backups, vendors and response plans.",
    blocks: [
      p("As the CEO of RJ Computers, a managed service provider dedicated to serving small businesses in Southern California, I've seen firsthand how critical robust cybersecurity measures are to maintaining business continuity and protecting sensitive data. The recent cyber incident at CDK Global, which affected 15,000 auto dealerships across the US and Canada, underscores the importance of these measures. Here's my take on what we can learn from this incident."),
      h2("The CDK Global incident: a wake-up call"),
      p("Last week, on June 19th, 2024, CDK Global faced a severe cyber incident that forced them to shut down most of their systems. This precautionary move aimed to protect customer data and minimize damage. Despite their efforts, a second cyber incident occurred later that evening, exacerbating the disruption and extending the downtime into the next day."),
      p("The impact on auto dealerships was substantial. CDK's software is integral to their operations, managing everything from customer appointments to deal records and service scheduling. With systems offline, dealerships couldn't access vital information, threatening their ability to close sales and potentially driving customers to competitors."),
      h2("Proactive measures are non-negotiable"),
      p("At RJ Computers, we emphasize the importance of proactive cybersecurity. The CDK incident is a stark reminder that investing in advanced threat detection and response solutions is not optional; it's essential. Regularly updated cybersecurity policies and comprehensive employee training are also critical. Our team ensures that all staff members are aware of potential threats and know how to respond effectively, significantly reducing the risk of successful cyberattacks."),
      h2("Data backup and recovery: a lifeline"),
      p("Having a robust data backup and recovery plan is crucial. Regular backups ensure that, in the event of a cyber incident, businesses can quickly restore critical data and resume operations. At RJ Computers, we don't just implement these backups; we rigorously test them to ensure they work when needed most."),
      h2("Managing third-party risks"),
      p("Many businesses rely on third-party vendors for various services, just as CDK's customers rely on them. It's vital to assess the cybersecurity practices of these vendors to ensure they meet your security standards. Clear communication channels with vendors are essential for fast response and coordination during incidents. At RJ Computers, we help our clients navigate these relationships, ensuring that all parties uphold stringent security measures."),
      h2("Incident response planning: be prepared"),
      p("An effective incident response plan can make a significant difference in minimizing the impact of a cyber incident. This plan should outline steps for identifying, containing, and eradicating threats, as well as communication strategies for informing stakeholders. At RJ Computers, we conduct regular drills and simulations to ensure our clients are prepared to execute their plans under pressure."),
      h2("Transparent customer communication"),
      p("During a cyber incident, transparent and timely communication with customers is essential. Informing them about the situation, the steps being taken to resolve it, and what they can expect helps maintain trust and reduce uncertainty. We emphasize this approach with our clients, ensuring they understand the importance of keeping their customers in the loop."),
      h2("Our role at RJ Computers"),
      p("As an MSP, RJ Computers is committed to enhancing the cybersecurity posture of Southern California's small businesses. We offer comprehensive managed IT and cybersecurity services, including 24/7 monitoring, regular security assessments, and detailed incident response planning. Our goal is to build resilient systems that can withstand cyber threats and ensure business continuity."),
      p("Moreover, we believe in educating our clients about cybersecurity. By fostering a culture of security awareness and proactive risk management, we help small businesses navigate the complexities of the digital landscape with confidence."),
      h2("Conclusion"),
      p("The CDK Global cyber incident is a powerful reminder of the vulnerabilities inherent in our digital world. For small businesses, the lessons are clear: proactive cybersecurity measures, robust data backup and recovery plans, effective incident response strategies, and transparent customer communication are essential. At RJ Computers, we are dedicated to helping our clients implement these measures and safeguard their operations against cyber threats. I am committed to ensuring that we remain vigilant and proactive in our approach to cybersecurity, providing our clients with the peace of mind they deserve."),
    ],
    seoTitle: "CDK Global Outage: Lessons for Business",
    metaDescription:
      "The CDK Global cyber incident took 15,000 car dealerships offline. What small businesses can learn about backups, vendor risk and incident response planning.",
  },
];

export const postBySlug = Object.fromEntries(posts.map((x) => [x.slug, x])) as Record<string, Post>;

/** Author name → role from the team list. */
export const authorRole = (name: string) => team.find((m) => m.name === name)?.role;

/** "2024-07-02" → "July 2, 2024" (UTC, so it never shifts a day). */
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** /blog index copy. */
export const blogPage = {
  h1: "Cybersecurity news and lessons for Southern California businesses.",
  lead: "Our team's take on the breaches and outages making headlines, and what they mean for organizations like yours.",
  listTitle: "Latest posts",
  moreTitle: "More from the blog",
  rssLabel: "Subscribe via RSS",
  ctaTitle: "Wondering how your business would hold up? Find out with a free assessment.",
  seoTitle: "Cybersecurity Blog for SoCal Businesses",
  metaDescription:
    "Cybersecurity news and practical lessons for Southern California businesses from the Robust Managed IT team: ransomware, data breaches, backups and response.",
};
