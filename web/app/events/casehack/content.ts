// Copy for the CaseHack landing page, taken from the Figma frame
// "CaseHack — Landing v4 (annotation / node / radar)". Edit details here, not in JSX.

// TODO: add the real RSVP and mentor application links. Until then the
// buttons scroll to the RSVP section or render as "link coming soon".
export const links = {
  rsvp: undefined as string | undefined,
  mentee: undefined as string | undefined,
  mentor: undefined as string | undefined,
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Schedule", href: "#schedule" },
  { label: "Roles", href: "#roles" },
  { label: "Judges & Mentors", href: "#judges" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  number: "Nº001",
  dates: "[ 06—07.02 ]",
  subtitle: "A two-day case competition × hackathon where students from every faculty crack a real industry challenge.",
  primaryCta: "> RSVP: OPEN",
  secondaryCta: "Become a mentor",
  tags: {
    case: "SUBJECT_01: CASE",
    hack: "SUBJECT_02: HACK",
    challenge: ["CHALLENGE: CLASSIFIED", "REVEAL //SAT, FEB 06"],
    focus: "FOCUS AREA",
  },
  config: {
    file: "casehack.config",
    lines: [
      { key: "EVENT_DATE", value: "\"SATURDAY, FEBRUARY 6\"" },
      { key: "EVENT_LOCATION", value: "\"TBA\"" },
      { key: "TEAM_SIZE", value: "\"UP TO 4\"" },
      { key: "REGISTRATION_TYPE", value: "[\"SOLO\",\"TEAM\"]" },
      { key: "EXPERIENCE_REQUIRED", value: "FALSE", tone: "warm" },
    ],
    prompt: ">READY_TO_BUILD?",
  },
};

export const about = {
  title: "About CaseHack",
  steps: [
    { icon: "magnifier", step: "STEP_01", title: "Crack the case", body: "Get a real industry problem. Find the root cause." },
    { icon: "pencil", step: "STEP_02", title: "Build the answer", body: "Build a solution and a working prototype." },
    { icon: "trophy", step: "STEP_03", title: "Pitch it live", body: "Pitch to the judges. Top 5 make the finals." },
  ],
  nodes: [
    { label: "T+0:00 REVEAL", left: 260, top: 18 },
    { label: "SAT 1:30 BUILD", left: 671, top: 0 },
    { label: "SUN 11:30 SUBMIT", left: 1088, top: 24 },
  ],
} as const;

export type ScheduleRow = { time: string; label: string; key?: boolean };

export const schedule = {
  title: "The weekend",
  days: [
    {
      file: "day_01.log",
      day: "DAY_01",
      when: "SAT FEB 6  ·  10:00 AM – 10:00 PM",
      rows: [
        { time: "10:00", label: "Registration & check-in" },
        { time: "10:30", label: "Opening ceremony + keynote Q&A" },
        { time: "11:10", label: "Challenge reveal", key: true },
        { time: "11:30", label: "Team formation" },
        { time: "12:20", label: "Workshops: problem-solving & building an MVP" },
        { time: "1:30", label: "Hacking + mentorship round" },
        { time: "6:30", label: "Dinner" },
        { time: "7:15", label: "Hacking: prototype & pitch prep" },
        { time: "9:30", label: "Day 1 wrap-up" },
      ] as ScheduleRow[],
    },
    {
      file: "day_02.log",
      day: "DAY_02",
      when: "SUN FEB 7  ·  10:00 AM – 5:30 PM",
      rows: [
        { time: "10:00", label: "Check-in & Day 2 briefing" },
        { time: "10:15", label: "Workshop: pitching your innovation" },
        { time: "10:40", label: "Final hacking session" },
        { time: "11:30", label: "Submission deadline (Devpost)", key: true },
        { time: "12:00", label: "Preliminary judging" },
        { time: "3:30", label: "Finalist presentations (top 5)" },
        { time: "4:45", label: "Final judging & networking" },
        { time: "5:00", label: "Awards & closing ceremony", key: true },
      ] as ScheduleRow[],
    },
  ],
};

// Pixel squares in the corner of each role card: [left, top, opacity].
const menteePixels: [number, number, number][] = [
  [360, 0, 0.17], [444, 0, 0.17], [472, 0, 0.52], [528, 0, 0.64], [584, 0, 0.63],
  [360, 28, 0.26], [416, 28, 0.64], [556, 28, 0.43], [584, 28, 0.22],
  [360, 56, 0.49], [388, 56, 0.71], [444, 56, 0.21], [556, 56, 0.63], [584, 56, 0.56],
  [528, 84, 0.31], [556, 84, 0.53], [472, 112, 0.54], [472, 140, 0.2],
  [388, 168, 0.26], [472, 168, 0.46], [528, 168, 0.68], [556, 196, 0.19],
];
// Mentor card: opacity < 0 marks a violet square.
const mentorPixels: [number, number, number][] = [
  [360, 0, 0.42], [388, 0, -1], [444, 0, 0.46], [500, 0, 0.32], [528, 0, 0.58], [556, 0, -1], [584, 0, 0.65],
  [388, 28, 0.28], [528, 28, 0.33], [584, 28, -1],
  [416, 56, 0.38], [500, 56, 0.52], [556, 56, 0.69], [584, 56, -1],
  [444, 84, 0.63], [584, 84, 0.3], [388, 112, 0.72], [500, 112, -1], [584, 140, 0.18],
  [360, 168, 0.65], [388, 168, 0.36], [500, 168, -1], [528, 168, 0.49], [528, 224, 0.25],
];

export const roles = [
  {
    id: "mentee",
    tone: "light",
    icon: "people",
    eyebrow: "APPLICATIONS // MENTEES",
    title: ["Join as", "a mentee"],
    body: "New to this? Mentors have your back.",
    cta: "[ APPLY_AS_MENTEE ]",
    pixels: menteePixels,
  },
  {
    id: "mentor",
    tone: "dark",
    icon: "bulb",
    eyebrow: "APPLICATIONS // MENTORS",
    title: ["Be a", "mentor"],
    body: "Guide the next wave of builders.",
    cta: "[ APPLY_AS_MENTOR ]",
    pixels: mentorPixels,
  },
] as const;

export const people = {
  title: ["meet the", "judges & mentors"],
  tabs: ["JUDGES", "MENTORS"] as const,
  slots: 4,
  placeholder: "Announcing soon",
  more: "> More judges & mentors loading…",
};

// [left, top, colour, opacity] for the pixel noise across each portrait placeholder.
export const portraitPixels: [number, number, "mint" | "pale", number][] = [
  [0, 293, "mint", 0.6], [27, 293, "pale", 0.54], [81, 293, "mint", 0.47], [135, 293, "mint", 0.41], [162, 293, "mint", 0.42], [270, 293, "pale", 0.35],
  [0, 266, "pale", 0.28], [27, 266, "pale", 0.29], [81, 266, "mint", 0.69], [243, 266, "mint", 0.43], [270, 266, "pale", 0.49],
  [27, 239, "pale", 0.49], [81, 239, "pale", 0.35], [135, 239, "pale", 0.44], [162, 239, "pale", 0.21], [270, 239, "pale", 0.54],
  [162, 212, "mint", 0.43],
];

export const faq = {
  title: "FAQ",
  items: [
    { q: "Who can join?", a: "Every faculty welcome: business, CS, engineering, design." },
    { q: "Do I need experience?", a: "No. Workshops on problem-solving, building an MVP and pitching cover what you need, and mentors are around all weekend. EXPERIENCE_REQUIRED = FALSE." },
    { q: "Can I come without a team?", a: "Yes. Register solo and join the team-matching session on Day 1, or bring a pre-formed team of up to 4." },
    { q: "When and where is it?", a: "Saturday Feb 6 (10 AM – 10 PM) and Sunday Feb 7 (10 AM – 5:30 PM). Venue to be announced." },
    { q: "What do we submit?", a: "A pitch deck (max 10 slides), a prototype (working MVP, interactive Figma or proof of concept) and a live pitch. Submit on Devpost by 11:30 AM Sunday; GitHub links welcome." },
    { q: "What should I bring?", a: "Your laptop and charger, plus a notebook for brainstorming and mentor feedback. Meals and refreshments are provided." },
  ],
};

export const cta = {
  title: ">READY_TO_BUILD?",
  body: "Feb 6–7. Come solo or bring a team.",
  button: "[ RSVP NOW ]",
  target: ["TARGET: RSVP", "M=0.120 // 120 SEATS"],
  tickerLeft: "06—07.02",
  tickerRight: "CASE×HACK",
  footer: { brand: "------ UBC STARTUPS ------", handle: "@UBCSTARTUPS  ·  ubcstartups.com", copy: "© CaseHack" },
};
