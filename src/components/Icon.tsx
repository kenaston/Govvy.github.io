import type { ReactNode, SVGProps } from "react";

type IconName =
  // category icons
  | "savings"
  | "nutrition"
  | "health"
  | "housing"
  | "accessibility"
  | "family"
  | "seniors"
  | "jobs"
  | "education"
  | "legal"
  | "veterans"
  | "transportation"
  | "business"
  | "safety"
  | "civic"
  // ui icons
  | "search"
  | "arrow-right"
  | "external"
  | "map-pin"
  | "phone"
  | "check"
  | "sun"
  | "compass"
  | "grid"
  | "close"
  | "menu"
  | "filter"
  | "sparkle"
  | "shield"
  | "heart";

const paths: Record<IconName, ReactNode> = {
  savings: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8M9.5 10.5c0-1 1.1-1.6 2.5-1.6s2.4.6 2.4 1.5c0 2-4.8 1-4.8 3 0 1 1.1 1.6 2.4 1.6s2.5-.6 2.5-1.6" />
    </>
  ),
  nutrition: (
    <>
      <path d="M12 7c0-2.5 2-4 4.5-4C16 6 14.5 7.5 12 7Z" />
      <path d="M7 9c-2.2 0-4 1.9-4 4.6C3 18 6.5 21 9.5 21c1 0 1.7-.4 2.5-.4s1.5.4 2.5.4c3 0 6.5-3 6.5-7.4 0-2.7-1.8-4.6-4-4.6-1.6 0-2.4.8-3.5.8S8.6 9 7 9Z" />
    </>
  ),
  health: (
    <>
      <path d="M3.5 9.5a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2c0 5-5.7 8.6-8.5 10.5C8.7 18.1 3.5 14.5 3.5 9.5Z" />
      <path d="M8.5 11h2l1-2 1.5 4 1-2h2" />
    </>
  ),
  housing: (
    <>
      <path d="M4 10.5 12 4l8 6.5" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  accessibility: (
    <>
      <circle cx="12" cy="4.5" r="1.6" />
      <path d="M5 8h14M12 8v5m0 0 3.5 7M12 13l-3.5 7" />
    </>
  ),
  family: (
    <>
      <circle cx="8" cy="7" r="2.4" />
      <circle cx="16" cy="7" r="2.4" />
      <path d="M3.5 20c0-3 2-4.8 4.5-4.8S12.5 17 12.5 20M11.5 20c0-3 2-4.8 4.5-4.8s4.5 1.8 4.5 4.8" />
    </>
  ),
  seniors: (
    <>
      <circle cx="11" cy="5" r="2.2" />
      <path d="M11 8v6m0-3 3-1m-3 4-2.5 6m2.5-6 2.5 6M17 8v13" />
    </>
  ),
  jobs: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12h18" />
    </>
  ),
  education: (
    <>
      <path d="M12 4 2.5 9 12 14l9.5-5L12 4Z" />
      <path d="M6 11v4.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V11M21.5 9v5" />
    </>
  ),
  legal: (
    <>
      <path d="M12 3v18M7 21h10M5 7l3-1 4-1 4 1 3 1" />
      <path d="M5 7 3 13a3 3 0 0 0 4 0L5 7ZM19 7l-2 6a3 3 0 0 0 4 0l-2-6Z" />
    </>
  ),
  veterans: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" />
      <path d="M12 6.5 13 8.4l2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 8.7l2-.3 1-1.9Z" />
    </>
  ),
  transportation: (
    <>
      <path d="M4 13l1.5-5A2 2 0 0 1 7.4 6.5h9.2A2 2 0 0 1 18.5 8L20 13" />
      <path d="M3.5 13h17v4a1 1 0 0 1-1 1H18a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1v-4Z" />
      <circle cx="7" cy="15.5" r="0.6" />
      <circle cx="17" cy="15.5" r="0.6" />
    </>
  ),
  business: (
    <>
      <path d="M5 8.5h14V20H5z" />
      <path d="M5 8.5 7 4h10l2 4.5M9.5 12.5h5" />
    </>
  ),
  safety: (
    <>
      <path d="M12 3c2.5 1.8 5 2.5 7 2.5 0 7-2.8 11.5-7 13.5C7.8 17 5 12.5 5 5.5c2 0 4.5-.7 7-2.5Z" />
      <path d="M9.5 12l1.8 1.8 3.5-3.6" />
    </>
  ),
  civic: (
    <>
      <path d="M4 9.5 12 4l8 5.5" />
      <path d="M5 9.5V19h14V9.5M5 19h14M8 12v4M12 12v4M16 12v4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-3.6-3.6" />
    </>
  ),
  "arrow-right": <path d="M5 12h14m-6-6 6 6-6 6" />,
  external: (
    <>
      <path d="M14 5h5v5M19 5l-8 8" />
      <path d="M18 13.5V18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4.5" />
    </>
  ),
  "map-pin": (
    <>
      <path d="M12 21s-6.5-5.5-6.5-10.5A6.5 6.5 0 0 1 18.5 10.5C18.5 15.5 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </>
  ),
  phone: (
    <path d="M5 4h3.5l1.5 4-2 1.5a12 12 0 0 0 5 5l1.5-2 4 1.5V19a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z" />
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  filter: <path d="M3 5h18l-7 8v5l-4 2v-7L3 5Z" />,
  sparkle: (
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
  ),
  shield: (
    <path d="M12 3l7 3v5c0 5-3.2 8.5-7 10-3.8-1.5-7-5-7-10V6l7-3Z" />
  ),
  heart: (
    <path d="M12 20s-7-4.4-9.2-9C1.4 8 3 4.8 6.2 4.8c2 0 3.2 1.2 3.8 2.4.6-1.2 1.8-2.4 3.8-2.4C21 4.8 22.6 8 21.2 11 19 15.6 12 20 12 20Z" />
  ),
};

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 24, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

export type { IconName };
