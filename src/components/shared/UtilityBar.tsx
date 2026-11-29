import { contact, utilityLinks } from "@/content/site";

/** Thin top bar with a breach hotline, in the style of enterprise security vendors. */
export function UtilityBar({ className = "", linkClassName = "", alertClassName = "" }: { className?: string; linkClassName?: string; alertClassName?: string }) {
  return (
    <div className={`text-[13px] ${className}`}>
      <div className="mx-auto flex h-11 max-w-[1440px] items-center justify-between gap-4 px-5 lg:h-9 lg:px-10">
        <a href={contact.phoneHref} className={`block min-w-0 truncate font-semibold leading-[44px] lg:leading-9 ${alertClassName}`}>
          Experiencing a breach? <span className="underline underline-offset-2">Call {contact.phone} now</span>
        </a>
        <ul className="hidden items-center gap-5 sm:flex">
          {utilityLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className={`inline-flex h-11 items-center lg:h-9 ${linkClassName}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
