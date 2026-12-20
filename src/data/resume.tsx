// Everything on the page comes from this file. Edit here, not in the components.
// Rule for this file: every fact must be true and checkable. No invented numbers.
import {
  siClaude,
  siCloudflare,
  siCloudflareworkers,
  siDrizzle,
  siExpo,
  siGit,
  siGithubactions,
  siHono,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siRazorpay,
  siReact,
  siResend,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

export const PROFILE = {
  name: "Panshul Bharadwaj",
  initials: "PB",
  handle: "panshul",
  url: "https://panshulbh16.github.io",
  // Drop a square photo at public/me.jpg and set this to "/me.jpg". Until then About is text only.
  avatarUrl: "",
  role: "Technology Consultant & Product Engineer",
  description:
    "I build Oracle Fusion Sales and Service applications at Deloitte USI. My independent projects include Voykoo, an AI travel planner live on the web, the App Store and Google Play, and FlightNudge, a mobile flight tracker.",
  location: "Bengaluru, India",
  email: "bharadwajpanshul@gmail.com",
  github: "https://github.com/panshulbh16",
  linkedin: "https://www.linkedin.com/in/panshul-bharadwaj",
};

// Badge above the name. Deliberately not an availability signal.
export const HERO_BADGE = { status: "5 featured projects", tags: "Oracle Cloud · Full-stack · AI" };

// Output of `describe engineer panshul` in the hero terminal. [key, value, accent?]
export const TERMINAL: [string, string, boolean?][] = [
  ["Name", "Panshul Bharadwaj"],
  ["Role", "Technology Consultant, Deloitte USI"],
  ["Practice", "Oracle CX · Redwood · Sales & Service Cloud"],
  ["Building on", "Oracle Cloud since 2021"],
  ["After hours", "Next.js · Cloudflare Workers · Claude"],
  ["Live", "Voykoo on web, App Store, Google Play"],
  ["Shipped", "Tailor"],
  ["Building", "FlightNudge · HeyTurbulence · Tuckd"],
  ["Location", "Bengaluru, India"],
  ["Status", "Shipping", true],
];

// ~/about, revealed word by word on scroll. The first paragraph stays fully lit.
export const ABOUT = [
  "I'm a technology consultant in Deloitte's Oracle CX practice, where I design and build sales and service systems on Oracle Cloud Redwood for companies in the US and Canada.",
  "Before Deloitte I worked at SoftClouds, building Oracle Sales and Service Cloud implementations and custom Visual Builder extensions for global clients.",
  "Outside work I build Voykoo, a travel planner that turns dates, interests and driving pace into a day-by-day itinerary. It's live on the web, the App Store and Google Play. I'm also developing FlightNudge, a mobile flight tracker.",
];

export type Link = { label: string; href: string };

export type Experience = {
  org: string;
  href?: string;
  unit?: string;
  dates: string;
  place?: string;
  roles: { title: string; bullets: { lead: string; rest: string }[] }[];
  tech: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    org: "Deloitte USI",
    href: "https://www.deloitte.com/",
    unit: "Oracle CX practice",
    dates: "Aug 2025 – Present",
    place: "India",
    roles: [
      {
        title: "Technology Consultant",
        bullets: [
          {
            lead: "Design and build enterprise systems on Oracle Cloud Redwood",
            rest: " (Sales & Service) for companies in the US and Canada.",
          },
          {
            lead: "Build custom application extensions and configuration",
            rest: " fitted to each client's sales and service processes.",
          },
        ],
      },
    ],
    tech: ["Oracle Fusion Cloud", "Redwood", "Sales Cloud", "Service Cloud", "VBS", "System design"],
  },
  {
    org: "SoftClouds",
    href: "https://www.softclouds.com/",
    dates: "Jun 2022 – Jul 2025",
    place: "India",
    roles: [
      {
        title: "Software Engineer",
        bullets: [
          {
            lead: "Built and extended Oracle Sales Cloud and Service Cloud implementations",
            rest: " for global clients.",
          },
          {
            lead: "Developed custom application extensions and UIs on Visual Builder Studio (VBS)",
            rest: ", groundwork for the Redwood work that followed.",
          },
        ],
      },
    ],
    tech: ["Oracle Sales Cloud", "Oracle Service Cloud", "VBS", "JavaScript"],
  },
];

export const EDUCATION = {
  name: "MS Ramaiah University of Applied Sciences",
  href: "https://www.msruas.ac.in/",
  place: "Bengaluru",
};

export type Skill = { name: string; icon?: SimpleIcon; oracle?: true };
export type SkillGroup = { title: string; icon: "code" | "layers" | "cloud" | "oracle" | "wrench"; skills: Skill[] };

const S = {
  ts: { name: "TypeScript", icon: siTypescript },
  js: { name: "JavaScript", icon: siJavascript },
  py: { name: "Python", icon: siPython },
  react: { name: "React", icon: siReact },
  next: { name: "Next.js", icon: siNextdotjs },
  rn: { name: "React Native", icon: siReact },
  expo: { name: "Expo", icon: siExpo },
  node: { name: "Node.js", icon: siNodedotjs },
  hono: { name: "Hono", icon: siHono },
  tw: { name: "Tailwind CSS", icon: siTailwindcss },
  cfw: { name: "Cloudflare Workers", icon: siCloudflareworkers },
  d1: { name: "Cloudflare D1", icon: siCloudflare },
  sqlite: { name: "SQLite", icon: siSqlite },
  pg: { name: "PostgreSQL", icon: siPostgresql },
  drizzle: { name: "Drizzle", icon: siDrizzle },
  claude: { name: "Claude API", icon: siClaude },
  git: { name: "Git", icon: siGit },
  gha: { name: "GitHub Actions", icon: siGithubactions },
  vitest: { name: "Vitest", icon: siVitest },
  razorpay: { name: "Razorpay", icon: siRazorpay },
  resend: { name: "Resend", icon: siResend },
} satisfies Record<string, Skill>;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Oracle Cloud",
    icon: "oracle",
    skills: [
      { name: "Oracle Fusion Cloud", oracle: true },
      { name: "Sales & Service Cloud", oracle: true },
      { name: "Oracle AI Agent Studio", oracle: true },
      { name: "Redwood", oracle: true },
      { name: "Visual Builder Studio (VBS)", oracle: true },
    ],
  },
  { title: "Applied AI", icon: "layers", skills: [S.claude, { name: "Retrieval-augmented generation" }, { name: "Prompt engineering" }] },
  { title: "Languages", icon: "code", skills: [S.ts, S.js, S.py] },
  { title: "Frameworks", icon: "layers", skills: [S.react, S.next, S.rn, S.expo, S.node, S.hono, S.tw] },
  { title: "Cloud & Data", icon: "cloud", skills: [S.cfw, S.d1, S.sqlite, S.pg, S.drizzle] },
  { title: "Tools", icon: "wrench", skills: [S.git, S.gha, S.vitest, S.razorpay, S.resend] },
];

// The two scrolling rows above the skill cards.
export const MARQUEE: Skill[][] = [
  [S.ts, S.react, S.next, S.cfw, S.claude, S.hono, S.d1, S.tw, S.expo, S.node],
  [S.sqlite, S.pg, S.drizzle, S.razorpay, S.resend, S.gha, S.vitest, S.git, S.py, S.js],
];

export type Project = {
  title: string;
  // Public URL. Omitted for work that is not public yet; `status` says why.
  href?: string;
  status?: string;
  // Live and installable: shows a "Live" tag and the store buttons.
  live?: true;
  stores?: { appStore: string; googlePlay: string };
  source?: string;
  category: string;
  dates: string;
  // The big gradient figure. Only facts the product itself states.
  stat: { value: string; label: string };
  description: string;
  // How it works, ticked off as the card scrolls into view.
  steps: string[];
  tech: string[];
  image: string;
  imageAlt: string;
  // Page Destroyer only: install link + smash button instead of "Visit".
  extension?: true;
};

export const PROJECTS: Project[] = [
  {
    title: "FlightNudge",
    href: "https://flightnudge.com/",
    category: "Travel · flights",
    dates: "Coming early 2027",
    stat: { value: "5 alerts", label: "delay, gate, cancellation, diversion and baggage belt, as they change" },
    description:
      "A live flight tracker for iPhone and Android. Add a flight from a ticket PDF, a screenshot, a boarding pass or your calendar, get alerts the moment anything changes, and share it on WhatsApp with one link.",
    steps: ["Import a ticket or boarding pass", "Alerts for gate, delay and cancellation", "Fog and check-in reminders", "Baggage belt the moment you land"],
    tech: ["SwiftUI", "Kotlin", "Jetpack Compose", "Supabase", "Postgres", "Deno", "FCM", "AeroDataBox"],
    image: "/assets/img/flightnudge-blr-pnq.svg",
    imageAlt: "FlightNudge sample flight route from Bengaluru (BLR) to Pune (PNQ)",
  },
  {
    title: "HeyTurbulence",
    href: "https://heyturbulence.com/",
    category: "Travel · flights",
    dates: "Nov 2026 · live prototype",
    stat: { value: "16 days", label: "of turbulence forecast, flight by flight, before you fly" },
    description:
      "See how bumpy any flight may be, up to 16 days ahead. Import your flights from Google Calendar, see every route on a globe, and turn a trip into a share card for Stories or your feed.",
    steps: ["Check turbulence before you fly", "Import flights from Calendar", "See your routes on the globe", "Share a Story or Feed card"],
    tech: ["Vite", "Canvas", "D3", "Google Calendar API", "Open-Meteo", "AeroDataBox"],
    image: "/assets/img/heyturbulence-800.webp",
    imageAlt: "HeyTurbulence: a globe with flight routes beside travel stats and a next-takeoff card",
  },
  {
    title: "Voykoo",
    href: "https://voykoo.com/",
    live: true,
    stores: {
      appStore: "https://apps.apple.com/app/id6836862328",
      googlePlay: "https://play.google.com/store/apps/details?id=com.heyroamly.app",
    },
    category: "Travel · AI",
    dates: "Web, iPhone and Android",
    stat: { value: "2 modes", label: "city itineraries and road trips" },
    description:
      "An AI trip planner for road trips with friends: it paces the route, daily drive times and stops, then your group joins in. Or a day-by-day plan for any city.",
    steps: ["Destination, dates and pace", "Route and stops planned", "Publish the trip", "Friends ask to join"],
    tech: ["Next.js", "Cloudflare Workers", "D1", "Drizzle", "Claude", "Razorpay"],
    image: "/assets/img/voykoo-800.webp",
    imageAlt: "Voykoo trip planner: Where to next?, with Bali, Dolomites and Kyoto photos beside the trip form",
  },
  {
    title: "Tailor",
    href: "https://tailor-production-6d17.up.railway.app/",
    source: "https://github.com/panshulbh16/tailor",
    category: "Careers · AI",
    dates: "Sep 2026",
    stat: { value: "0–100", label: "honest fit score, streamed in seconds" },
    description:
      "Paste a résumé and a job description. Tailor returns a fit score, the gaps, and a résumé rewritten for that role using only what's on it, streamed in as it writes.",
    steps: ["Résumé and job description", "Fit score and verdict", "Gaps called out", "Rewrite streams in"],
    tech: ["Next.js", "Claude", "SQLite", "Razorpay"],
    image: "/assets/img/tailor-800.webp",
    imageAlt: "Tailor: résumé and job-description boxes beside a results panel",
  },
  {
    title: "Tuckd",
    status: "In development",
    category: "Security · Apple",
    dates: "Dec 2026",
    stat: { value: "AES-256", label: "encryption on your device, opened with Face ID or Touch ID" },
    description:
      "A native password manager for iPhone and Mac. Logins and notes are encrypted on your device and sync through your own iCloud. There is no Tuckd account to create, and it works offline.",
    steps: ["Face ID or Touch ID on every open", "Logins saved by website or app", "Notes on small colorful cards", "Weak and reused passwords flagged", "Encrypted backup and recovery file"],
    tech: ["Swift 6", "SwiftUI", "CryptoKit", "Argon2id", "Keychain", "LocalAuthentication"],
    image: "/assets/img/tuckd-1200.webp",
    imageAlt: "Tuckd on a Mac, showing a saved login on an emerald card, beside colorful note cards on an iPhone",
  },
];

export const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
