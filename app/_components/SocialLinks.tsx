import type { Social } from "../_lib/party";

const PLATFORM: Record<Social["platform"], { label: string; color: string; icon: React.ReactNode }> = {
  facebook: {
    label: "Facebook",
    color: "bg-[#1877f2] text-white",
    icon: <path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l.5-4H14V8.6c0-.4.3-.6.6-.6Z" fill="currentColor" />,
  },
  messenger: {
    label: "Messenger",
    color: "bg-[#0a7cff] text-white",
    icon: (
      <>
        <path d="M12 2C6.5 2 2 6.1 2 11.3c0 2.9 1.4 5.5 3.7 7.2V22l3.4-1.9c.9.3 1.9.4 2.9.4 5.5 0 10-4.1 10-9.2S17.5 2 12 2Z" fill="currentColor" />
        <path d="m6.5 14 3.6-3.8 2.2 2.2 4-2.2-3.6 3.8-2.2-2.2Z" fill="#0a7cff" />
      </>
    ),
  },
  instagram: {
    label: "Instagram",
    color: "bg-[#e1306c] text-white",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </g>
    ),
  },
  tiktok: {
    label: "TikTok",
    color: "bg-ink text-white",
    icon: <path d="M14 3h3c.3 2 1.7 3.4 4 3.6v3.1c-1.5 0-2.9-.4-4-1.2V15a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 3 2.8Z" fill="currentColor" />,
  },
};

/** A platform's logo, sized by the caller. */
export function SocialIcon({ platform, className }: { platform: Social["platform"]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {PLATFORM[platform].icon}
    </svg>
  );
}

type Props = {
  socials: readonly Social[];
  /** Text before each name, e.g. "Message" gives "Message Aden's Parents". */
  verb?: string;
  /** Full-width buttons stacked down the column. */
  stretch?: boolean;
  /** Runs as a button is clicked, before the profile opens. */
  onOpen?: () => void;
};

/** Buttons linking to the parents' social media profiles. */
export function SocialLinks({ socials, verb, stretch = false, onOpen }: Props) {
  return (
    <ul className={stretch ? "grid gap-3" : "flex flex-wrap justify-center gap-3"}>
      {socials.map((social) => {
        const p = PLATFORM[social.platform];
        return (
          <li key={social.url}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onOpen}
              className={`block-btn px-4 py-2 font-sans text-base font-extrabold ${p.color} ${stretch ? "w-full py-3" : ""}`}
            >
              <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden>
                {p.icon}
              </svg>
              {verb ? `${verb} ${social.name}` : social.name}
              <span className="sr-only"> on {p.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
