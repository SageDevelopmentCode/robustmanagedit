/**
 * Service pages content: one entry per page at /services/<slug>.
 *
 * Source: the old robustmanagedit.com service pages (/our-*-services, Wayback snapshot
 * read 2026-11-26), lightly edited for clarity. Capabilities and FAQs keep the original
 * meaning; off-topic FAQs from the old pages were replaced with ones grounded in facts
 * the business confirmed (24/7 support, Whittier engineers, on-demand billing, HIPAA/DoD work).
 * No invented statistics. Add a service here and its page, menu item, footer link and legacy redirect appear.
 */
import type { IndustrySlug } from "./industries";
import { images } from "./site";

export type ServiceSlug =
  | "managed-it"
  | "cybersecurity"
  | "security-monitoring"
  | "siem"
  | "cloud-management"
  | "backup-recovery"
  | "compliance";

export type PillarId = "protect" | "manage" | "comply";

export type ServiceDetail = {
  slug: ServiceSlug;
  name: string;
  /** One-line summary for menus, cards and lists. */
  summary: string;
  pillar: PillarId;
  /** Defense Rings layer this page opens on (see defenseLayers in site.ts). */
  layer: string;
  /** Contact form topic preselected on this page (must match helpOptions in site.ts). */
  help: string;
  headline: string;
  intro: string;
  capabilities: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  industries: IndustrySlug[];
  /** Testimonial org shown as proof (must exist in testimonials). */
  proofOrg: string;
  /** Optional real fact shown beside the proof quote. */
  proofNote?: string;
  related: ServiceSlug[];
  image: (typeof images)[keyof typeof images];
  legacyPath: string;
  /** Page part of the <title> (≤ 39 chars; the layout appends " | Robust Managed IT"). Lead with the search phrase. */
  seoTitle: string;
  /** 120–160 characters: service, place, differentiator. */
  metaDescription: string;
};

export const pillarsMeta: Record<PillarId, { name: string; promise: string }> = {
  protect: { name: "Protect", promise: "Stop threats before they become incidents." },
  manage: { name: "Manage", promise: "Technology that just works, so your team can too." },
  comply: { name: "Comply", promise: "Meet the standards your customers and regulators expect." },
};

export const services: ServiceDetail[] = [
  {
    slug: "managed-it",
    name: "Managed IT & Help Desk",
    summary: "Proactive monitoring, fast fixes and strategic planning for one predictable monthly price.",
    pillar: "manage",
    layer: "engineers",
    help: "Managed IT / help desk",
    headline: "Your IT department, without the overhead.",
    intro:
      "We take care of your technology end to end: proactive system monitoring, fast issue resolution and strategic IT planning. Our engineers in Whittier support your whole team remotely or onsite, 24/7, for one predictable monthly price.",
    capabilities: [
      { title: "Proactive system monitoring", body: "We watch your systems around the clock and fix potential issues before they interrupt your operations." },
      { title: "Fast issue resolution", body: "Remote fixes in minutes for most problems, and onsite visits when the job needs hands. Less downtime, fewer disruptions." },
      { title: "Strategic IT planning", body: "We plan upgrades, budgets and technology changes with you, so IT supports your business goals instead of reacting to them." },
      { title: "Network security management", body: "Firewalls, VPNs and secure Wi-Fi, configured and maintained to protect your network from cyber threats." },
      { title: "Data backup and recovery", body: "Automated, secure backups of your critical data, with efficient recovery options if anything is lost." },
      { title: "Infrastructure optimization", body: "We regularly review and improve your IT setup so it performs well, scales with your business and stays reliable." },
    ],
    faqs: [
      {
        q: "What are managed IT services, and why does my organization need them?",
        a: "Managed IT means handing responsibility for your technology to a dedicated team that watches over it, fixes problems and plans ahead. You get a full IT department for one predictable monthly price, without hiring one.",
      },
      {
        q: "Is your help desk available 24/7?",
        a: "Yes. Our help desk and monitoring run 24/7, so your team can reach us when something goes wrong, not just during business hours.",
      },
      {
        q: "Do you support us onsite or only remotely?",
        a: "Both. Many issues are resolved quickly with remote support, and our Whittier-based engineers come onsite across Greater Los Angeles, Orange County and parts of San Bernardino when needed.",
      },
      {
        q: "Can we get help without a monthly agreement?",
        a: "Yes. We also offer on-demand support billed hourly or by project. A managed agreement is usually more cost-effective once you need regular help for your whole team.",
      },
      {
        q: "What systems do you support?",
        a: "All current versions of Windows and Windows Server, Microsoft 365, networks, firewalls, VPNs, phones and the hardware that runs your office. We're a Microsoft Certified Partner.",
      },
      {
        q: "How does proactive monitoring benefit my organization?",
        a: "By catching problems early, such as a failing drive, a missed update or a full disk, we fix them before they cause downtime, so your operations stay seamless.",
      },
    ],
    industries: ["manufacturing", "nonprofit", "medical", "financial"],
    proofOrg: "Mitchell Laboratories",
    proofNote: "Client since 2002",
    related: ["cybersecurity", "backup-recovery", "cloud-management"],
    image: images.serverTech,
    legacyPath: "/our-managed-it-services",
    seoTitle: "Managed IT Services & 24/7 Help Desk",
    metaDescription:
      "Managed IT and 24/7 help desk for Southern California businesses and non-profits. Proactive monitoring, fast remote and onsite fixes, strategic IT planning.",
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    summary: "Endpoint protection, threat intelligence and fast incident response, tailored to your business.",
    pillar: "protect",
    layer: "endpoint",
    help: "Cybersecurity & monitoring",
    headline: "Stop attacks before they become incidents.",
    intro:
      "From advanced threat detection to endpoint security and swift incident response, we build layered defenses tailored to your business. Our protection extends to SIEM and cloud security, so every device, account and workload is covered.",
    capabilities: [
      { title: "Endpoint security", body: "Advanced antivirus, hardened configurations and user education that turn every laptop, desktop and server into a strong line of defense." },
      { title: "Threat intelligence", body: "We track emerging threats and respond to them quickly on your behalf, so protection stays proactive, not reactive." },
      { title: "Automated incident response", body: "Rapid detection and containment of security incidents, minimizing the impact on your operations and the need for manual intervention." },
      { title: "Continuous security monitoring", body: "Real-time monitoring that detects and responds to security events as they happen, 24/7." },
      { title: "Cloud security", body: "Protection for your data and applications across Microsoft 365 and other cloud platforms." },
      { title: "SIEM", body: "Security Information and Event Management that correlates signals across your environment for real-time threat detection." },
    ],
    faqs: [
      {
        q: "What do your endpoint security services include?",
        a: "We secure every device on your network: advanced antivirus, optimized security configurations, patching and user education, so each endpoint is a strong defender against cyber threats.",
      },
      {
        q: "What does incident response involve?",
        a: "Planning ahead and acting fast. When something happens, we contain it, minimize downtime and restore normal operations, then close the gap so it can't happen twice.",
      },
      {
        q: "What user education do you provide?",
        a: "Training on recognizing phishing attempts, understanding security settings and safe online habits. Most breaches start with one convincing email.",
      },
      {
        q: "How does cloud security adapt to different platforms?",
        a: "We tailor security to the features and requirements of the cloud platforms you use, such as Microsoft 365, so the protection fits how your team actually works.",
      },
      {
        q: "We're a small organization. Are we really a target?",
        a: "Yes. Attackers often go after small and mid-sized organizations precisely because they're easier to break into. Enterprise-grade defenses are no longer optional.",
      },
      {
        q: "Where do we start?",
        a: "With a free cyber security risk assessment. We review your systems and show you where you're exposed before you commit to anything.",
      },
    ],
    industries: ["manufacturing", "financial", "medical"],
    proofOrg: "AdIndustries",
    related: ["security-monitoring", "siem", "compliance"],
    image: images.cables,
    legacyPath: "/our-cybersecurity-services",
    seoTitle: "Cybersecurity Services in Whittier, CA",
    metaDescription:
      "Cybersecurity for Southern California organizations: endpoint security, threat intelligence, incident response, cloud security and SIEM. Free risk assessment.",
  },
  {
    slug: "security-monitoring",
    name: "Security Monitoring",
    summary: "24/7 threat surveillance, vulnerability scanning, log management and incident response planning.",
    pillar: "protect",
    layer: "monitoring",
    help: "Cybersecurity & monitoring",
    headline: "Eyes on your environment, 24/7.",
    intro:
      "From continuous threat surveillance and vulnerability scanning to log management and incident response planning, we take a holistic approach to safeguarding your digital assets, and we're watching around the clock.",
    capabilities: [
      { title: "Continuous threat monitoring", body: "Proactive, 24/7 surveillance to detect and respond to potential security threats in real time." },
      { title: "Vulnerability scanning", body: "Regular assessments that identify and fix weaknesses in your environment before attackers find them." },
      { title: "Log management", body: "Collection, analysis and storage of log data to spot unusual activity and potential security incidents." },
      { title: "SIEM", body: "Security Information and Event Management for real-time threat detection across all your systems." },
      { title: "Incident response planning", body: "Preparation and swift execution of the right actions to minimize the impact of a security incident." },
      { title: "Compliance monitoring", body: "Continuous monitoring and reporting that show you're meeting industry regulations and standards." },
    ],
    faqs: [
      {
        q: "Why do we need threat detection and response?",
        a: "Threats move fast. Detecting and stopping them in real time keeps a suspicious login or a single infected laptop from escalating into a breach or a ransomware outage.",
      },
      {
        q: "How often should vulnerability scanning happen?",
        a: "It depends on your risk tolerance and how quickly your environment changes. Regular scheduled scans are the baseline, with more frequent scans for critical systems and whenever a major new threat emerges.",
      },
      {
        q: "Is monitoring really 24/7?",
        a: "Yes. Monitoring runs around the clock, including nights, weekends and holidays, when many attacks are timed to land.",
      },
      {
        q: "How quickly do you respond to an incident?",
        a: "Incident response is built for speed. The exact timeline depends on the nature and severity of the incident; our goal is always to contain it fast and restore normal operations with minimal downtime.",
      },
      {
        q: "Why does log management matter?",
        a: "Logs are the record of everything happening on your systems. Collecting and analyzing them is how unusual activity gets noticed, and it's often required to prove compliance after the fact.",
      },
      {
        q: "Can monitoring help with compliance?",
        a: "Yes. Continuous compliance monitoring and regular reports show auditors, insurers and customers that you're meeting the standards that apply to you.",
      },
    ],
    industries: ["manufacturing", "financial", "medical"],
    proofOrg: "YMCA Whittier",
    related: ["siem", "cybersecurity", "compliance"],
    image: images.rack,
    legacyPath: "/our-security-monitoring-services",
    seoTitle: "24/7 Security Monitoring Services",
    metaDescription:
      "24/7 security monitoring for Southern California businesses: threat monitoring, vulnerability scanning, log management, SIEM and incident response planning.",
  },
  {
    slug: "siem",
    name: "SIEM",
    summary: "Security Information and Event Management: deployment, continuous monitoring and real-time threat detection.",
    pillar: "protect",
    layer: "monitoring",
    help: "Cybersecurity & monitoring",
    headline: "Every signal, correlated and acted on.",
    intro:
      "Security Information and Event Management (SIEM) brings the activity from all your systems into one place. We deploy it, tune it to your environment, watch it continuously and act on what it finds.",
    capabilities: [
      { title: "SIEM deployment", body: "We plan and set up a SIEM solution that fits your environment, your risks and your budget." },
      { title: "Continuous monitoring", body: "We watch your SIEM for anything unusual and keep you updated on potential threats in real time." },
      { title: "Threat detection", body: "Correlation rules and smart technology that quickly find and flag potential cyber threats across your systems." },
      { title: "Incident response planning", body: "When the SIEM raises an alarm, there's already a plan, so we can respond quickly and minimize impact." },
      { title: "Log management", body: "Efficient collection, analysis and retention of log data for investigations, audits and proactive threat hunting." },
      { title: "SIEM optimization", body: "Continuous fine-tuning that cuts noise and keeps the system aligned with your evolving security needs." },
    ],
    faqs: [
      {
        q: "What is SIEM, and why do I need it?",
        a: "SIEM stands for Security Information and Event Management. It collects and analyzes activity from across your systems so threats can be spotted and stopped quickly. It's a core part of a secure, resilient environment.",
      },
      {
        q: "How does SIEM help identify and respond to threats?",
        a: "By correlating events that look harmless on their own, such as a login here or a file change there, SIEM reveals attacks in progress and alerts our team in real time.",
      },
      {
        q: "What does deployment involve, and how long does it take?",
        a: "We assess your environment, connect your systems and tune the rules to your organization. The timeline depends on your size and complexity; we work to get you protected as quickly as possible.",
      },
      {
        q: "What size organizations benefit from SIEM?",
        a: "Organizations of all sizes. The scale of the deployment varies, but the visibility SIEM provides improves security for small businesses and large ones alike.",
      },
      {
        q: "Can SIEM help with incident response planning?",
        a: "Yes. SIEM is central to incident response: it provides the alerts and the evidence, and our plans define exactly what happens next.",
      },
      {
        q: "How often is SIEM optimized?",
        a: "Continuously. We regularly adjust rules and integrations as your environment and the threat landscape change, so the system stays effective and quiet when nothing is wrong.",
      },
    ],
    industries: ["financial", "manufacturing", "medical"],
    proofOrg: "Slome Capital, Inc.",
    related: ["security-monitoring", "cybersecurity", "compliance"],
    image: images.networkTech,
    legacyPath: "/our-siem-services",
    seoTitle: "Managed SIEM & Log Monitoring",
    metaDescription:
      "Managed SIEM for Southern California organizations: deployment, 24/7 monitoring, threat detection, log management and continuous optimization.",
  },
  {
    slug: "cloud-management",
    name: "Cloud Management",
    summary: "Secure Microsoft 365 and cloud environments, from migration through day-to-day management.",
    pillar: "manage",
    layer: "cloud",
    help: "Cloud / Microsoft 365",
    headline: "Move to the cloud without opening new doors.",
    intro:
      "We design and run secure cloud environments tailored to your organization, from planning and migration to everyday management. As a Microsoft Certified Partner, we know Microsoft 365 inside out, and we know when moving a workload to the cloud actually makes sense.",
    capabilities: [
      { title: "Cloud security strategy", body: "A security plan built for your specific cloud environment, so your move to the cloud is secure and compliant from day one." },
      { title: "Cloud migration security", body: "Comprehensive protection during migration, so data moves smoothly without compromising its integrity." },
      { title: "Encryption and access controls", body: "Encryption and role-based access that keep your data confidential and prevent unauthorized access." },
      { title: "Microsoft 365 management", body: "Setup, security, maintenance and support for Microsoft 365 email, Teams, SharePoint and OneDrive." },
      { title: "Compliance assurance", body: "Continuous monitoring and reporting that keep your cloud environment aligned with industry regulations." },
      { title: "Cloud optimization", body: "Ongoing tuning for cost and performance, so you pay for what you need and it runs the way it should." },
    ],
    faqs: [
      {
        q: "When is the right time to move to the cloud?",
        a: "It depends on your servers, your software and your budget. We've helped many small businesses and non-profits make the call, and we'll tell you honestly when the cloud makes sense and when it doesn't.",
      },
      {
        q: "What is a cloud security strategy, and why does it matter?",
        a: "It's a plan for securing your specific cloud setup: identities, data, devices and sharing. Without one, a cloud move can quietly create new ways in for attackers.",
      },
      {
        q: "How do you keep data secure during migration?",
        a: "We plan the move, protect data in transit, verify it on arrival and lock down access before anyone relies on the new environment.",
      },
      {
        q: "Why are encryption and access controls important in the cloud?",
        a: "They ensure only the right people can reach your data, and that intercepted data can't be read. They're the foundation of confidentiality and of most compliance requirements.",
      },
      {
        q: "Do you support Microsoft 365?",
        a: "Yes. As a Microsoft Certified Partner, we set up, secure, maintain and support Microsoft 365 for organizations across Southern California.",
      },
      {
        q: "What is cloud optimization?",
        a: "Continuously fine-tuning your cloud services for cost and performance: removing unused licenses and resources and making sure everything runs efficiently as your needs change.",
      },
    ],
    industries: ["nonprofit", "financial", "medical"],
    proofOrg: "Spiritt",
    proofNote: "Secure remote access since 2006",
    related: ["managed-it", "backup-recovery", "cybersecurity"],
    image: images.engineer,
    legacyPath: "/our-cloud-management-services",
    seoTitle: "Cloud & Microsoft 365 Management",
    metaDescription:
      "Cloud management and Microsoft 365 support from a Microsoft Certified Partner in Southern California: secure migration, access controls and optimization.",
  },
  {
    slug: "backup-recovery",
    name: "Data Backup & Recovery",
    summary: "Automated, secure, offsite backups with tested recovery, so a bad day never becomes a lost business.",
    pillar: "manage",
    layer: "backup",
    help: "Backup & disaster recovery",
    headline: "Ransomware can't take what you can restore.",
    intro:
      "Our team runs reliable backup processes that reduce the risk of data loss from ransomware, hardware failure, human error or disaster. When something goes wrong, fast and tested recovery keeps downtime to a minimum.",
    capabilities: [
      { title: "Tailored backup strategies", body: "A backup plan built around what matters most to your organization, so nothing critical is left out." },
      { title: "Automatic data backup", body: "Backups run automatically on schedule, so your information is protected without anyone having to remember." },
      { title: "Secure offsite storage", body: "Up-to-date copies of critical data stored securely offsite and in the cloud, available even in a widespread disaster." },
      { title: "Easy data access", body: "Retrieving a lost file or folder is simple and quick, so your team gets back to work fast." },
      { title: "Swift disaster recovery", body: "Rapid recovery of systems and data after loss or disruption, minimizing downtime and keeping the business running." },
      { title: "Regular backup testing", body: "Routine restore tests that prove your backups work, and fix any issue before you ever need them." },
    ],
    faqs: [
      {
        q: "Why do we need data backup services?",
        a: "Because data loss is a matter of when, not if: ransomware, a failed drive, an accidental delete or a fire. A secure, retrievable copy is what turns a disaster into an inconvenience.",
      },
      {
        q: "How often should our data be backed up?",
        a: "It depends on how quickly your data changes and how much you can afford to lose. Automated backups at least daily are typical, with more frequent backups for critical systems.",
      },
      {
        q: "How secure is our backed-up data?",
        a: "Backups are encrypted and stored in secure, separate locations, so they're protected from threats, including ransomware on your main network.",
      },
      {
        q: "How quickly can data be recovered?",
        a: "It depends on the size and nature of what's lost. A single file takes minutes, a full server longer. Our goal is always to restore normal operations as quickly as possible.",
      },
      {
        q: "Do you test the backups?",
        a: "Yes. We regularly test restores to confirm backups are reliable, and fix problems before they ever affect a real recovery.",
      },
      {
        q: "Is backup part of disaster recovery planning?",
        a: "It's the core of it. We help you plan how the business keeps running if your office, server or systems are unavailable, starting with knowing your data is safe offsite.",
      },
    ],
    industries: ["medical", "nonprofit", "manufacturing", "financial"],
    proofOrg: "AdIndustries",
    related: ["managed-it", "cybersecurity", "cloud-management"],
    image: images.rack,
    legacyPath: "/our-data-backup-and-recovery-services",
    seoTitle: "Data Backup & Disaster Recovery",
    metaDescription:
      "Data backup and disaster recovery for Southern California businesses: automated offsite backups, regular restore testing and fast recovery.",
  },
  {
    slug: "compliance",
    name: "Compliance Assistance",
    summary: "Risk assessments, audits and controls for HIPAA, Department of Defense requirements and more.",
    pillar: "comply",
    layer: "compliance",
    help: "Compliance (HIPAA, DoD, etc.)",
    headline: "Pass the audit. Keep the trust.",
    intro:
      "We guide your organization through complex compliance frameworks such as HIPAA and Department of Defense requirements. We explain what applies to you, assess where you stand, then put the controls, policies and documentation in place to meet it.",
    capabilities: [
      { title: "Regulatory guidance", body: "Clear explanations of the rules your organization needs to follow, without the jargon." },
      { title: "Compliance assessments", body: "A close look at how your organization works to find gaps, followed by a plan to fix them." },
      { title: "Policy development", body: "Security and privacy policies that fit your organization, plus help making sure everyone knows and follows them." },
      { title: "Training and awareness", body: "Customized training that equips your team to meet their compliance obligations day to day." },
      { title: "Incident response planning", body: "Plans that handle security incidents quickly while still meeting your regulatory obligations." },
      { title: "Continuous monitoring and reporting", body: "Regular checks and reports that show how you're doing and keep you on track between audits." },
    ],
    faqs: [
      {
        q: "Why do we need compliance assistance?",
        a: "Regulations are complex and the penalties are real. Expert help keeps you on the right side of the rules, avoids fines and legal issues, and builds an environment that's genuinely secure.",
      },
      {
        q: "Which frameworks do you work with?",
        a: "We've guided clients through HIPAA (including Spiritt, a social-services non-profit) and Department of Defense requirements (including Mitchell Laboratories, a manufacturer), along with other industry standards.",
      },
      {
        q: "What does a compliance assessment involve?",
        a: "We examine your processes and systems against the requirements that apply to you, identify the gaps, and deliver a prioritized plan to close them.",
      },
      {
        q: "Can you help us write and roll out policies?",
        a: "Yes. We create policies that align with the standards and fit how you actually work, then help train your team so they're followed.",
      },
      {
        q: "Why does incident response planning matter for compliance?",
        a: "Many regulations require you to respond to incidents in specific ways and within specific timeframes. A plan made in advance means a fast, compliant response under pressure.",
      },
      {
        q: "How do you keep us compliant over time?",
        a: "With continuous monitoring and regular reporting, so you can see your compliance status at any time and stay ready for audits instead of scrambling before them.",
      },
    ],
    industries: ["medical", "manufacturing", "financial", "nonprofit"],
    proofOrg: "Spiritt",
    proofNote: "HIPAA compliance and secure remote work",
    related: ["security-monitoring", "cybersecurity", "siem"],
    image: images.finance,
    legacyPath: "/our-compliance-assistance-services",
    seoTitle: "HIPAA & DoD Compliance Assistance",
    metaDescription:
      "Compliance assistance in Southern California: HIPAA and Department of Defense requirements, risk assessments, policies, training and continuous monitoring.",
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s])) as Record<ServiceSlug, ServiceDetail>;

export const servicesByPillar = (pillar: PillarId) => services.filter((s) => s.pillar === pillar);

/** Defense Rings layer → the service page that covers it (used to link the diagram). */
export const layerService: Record<string, ServiceSlug> = {
  endpoint: "cybersecurity",
  identity: "cybersecurity",
  email: "cybersecurity",
  network: "managed-it",
  cloud: "cloud-management",
  backup: "backup-recovery",
  monitoring: "security-monitoring",
  compliance: "compliance",
  engineers: "managed-it",
};
