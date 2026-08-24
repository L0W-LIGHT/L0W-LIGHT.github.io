import { githubIcon, linkedinIcon } from "../data/brandIcons";

export type IconName =
  | "github"
  | "linkedin"
  | "mail"
  | "download"
  | "external"
  | "menu"
  | "close"
  | "arrow";

export interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

/** Lightweight inline SVG icon set. All icons inherit currentColor. */
export function Icon({ name, size = 18, className = "" }: IconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    focusable: "false",
    className,
  } as const;

  switch (name) {
    case "github":
      return (
        <svg {...common}>
          <path fill="currentColor" d={githubIcon} />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <path fill="currentColor" d={linkedinIcon} />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 5H20V19H4zM4 7l8 4 8-4M12 10v6M4 12h16"
          />
        </svg>
      );
    case "download":
      return (
        <svg {...common}>
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v6M6 15h12v3-6 15M4 19h16"
          />
        </svg>
      );
    case "external":
      return (
        <svg {...common}>
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16v-6H4 3h4V3zM13 5l7 2-4 8"
          />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            d="M4 7h16M4 13h16M4 19h16"
          />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            d="M5 5 19 19M19 5 5 19"
          />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 12h12M16 9l5 3-5 3"
          />
        </svg>
      );
  }
}