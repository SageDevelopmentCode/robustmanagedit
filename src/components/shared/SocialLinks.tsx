/** LinkedIn and Instagram links (monochrome marks; lucide has no brand icons). URLs come from `contact` in site.ts. */
import { brand, contact } from "@/content/site";

const LinkedIn = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const Instagram = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.25" />
    <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

export function SocialLinks({ className = "", linkClassName = "" }: { className?: string; linkClassName?: string }) {
  const items = [
    { name: "LinkedIn", href: contact.linkedin, Icon: LinkedIn },
    { name: "Instagram", href: contact.instagram, Icon: Instagram },
  ];
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {items.map(({ name, href, Icon }) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${brand.name} on ${name}`} className={`grid size-11 place-items-center rounded-[4px] transition ${linkClassName}`}>
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
