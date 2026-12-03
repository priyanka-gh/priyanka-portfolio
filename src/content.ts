// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Priyanka Ghansela",
  first: "Priyanka",
  last: "Ghansela",
  katakana: "プリヤンカ・ガンセラ",
  role: "Senior Software Engineer",
  company: "Tartan",
  base: "Gurugram, India",
  email: "priyanka.ghanselaa@gmail.com",
  github: "https://github.com/priyanka-gh",
  linkedin: "https://www.linkedin.com/in/priyanka-ghansela",
  resume: "/Priyanka_Ghansela_Resume.pdf",
  year: 2026, // footer copyright year
};

// Lines the hero bubble cycles through (auto, or on click).
// Each joke on the site appears once; "center a div" is set up here and
// paid off by the toy in the character profile.
export const bubbleLines = [
  "I can center a div. Both axes. First try.",
  "Your token expired? You didn't notice. That was me.",
  "Hydration mismatch? We're not on speaking terms.",
  "I read the React docs. Then they changed. So I read them again.",
];

// What she's thinking in chapter 1 (typed out, one at a time).
export const thoughts = [
  "…does this still work offline?",
  "…what if the token expires mid-upload?",
  "…can you reach this with only a keyboard?",
];

// The joke ticker under the cover.
export const tickerJokes = [
  "useEffect ran twice. Again.",
  "Just one more npm install",
  "Deploy on Friday? Bold.",
  "It's not a bug, it's an undocumented feature",
  "Semicolons are optional. My opinions are not",
  "git push --force (kidding)",
  "div2-final-FINAL.tsx",
];

// The rumbling "menacing aura" band before the character profile.
export const menace = ["ゴゴゴゴ", "ドドドド", "ゴゴゴゴゴ", "ドドド", "ゴゴゴ", "ドドドドド"];

export const about = {
  lead: "I build the parts of a product that have to keep working when the network drops, the data is messy and the brand belongs to someone else.",
  body: [
    "I'm a frontend engineer at Tartan, where I joined as the only frontend engineer on a core product and now architect the pieces other teams build on: an embeddable SDK, the onboarding engine, the data layer and the design system.",
    "Most of my work sits where products meet each other. Payroll systems talking to HR tools, one dashboard dressed in fifteen clients' brands, a popup handing a login to an iframe on someone else's domain. I like making that handover feel boring for the person on the other side.",
  ],
};

export type Panel = {
  sfx: string;
  title: string;
  text: string;
  stat?: { value: string; label: string };
  aside?: string; // a small joke bubble stuck to the panel
};

export const tartanArc: Panel[] = [
  {
    sfx: "PLUG!",
    title: "Connect Payroll SDK",
    text: "A zero-dependency JavaScript library, delivered from a CDN, that drops Tartan's whole payroll-connection flow into a client's product with a single script tag. Employees connect through their HRMS, a CSV upload or SFTP.",
    stat: { value: "15", label: "B2B clients, each white-labelled" },
    aside: "Zero dependencies. My node_modules could never.",
  },
  {
    sfx: "SHHK",
    title: "Cross-origin OAuth handshake",
    text: "The SDK opens a login popup, then relays the auth code back to the embedded iframe over origin-verified postMessage, so people connect their HRMS without leaving the host app.",
    aside: "CORS? Handled. Cried a little.",
  },
  {
    sfx: "CLICK!",
    title: "Onboarding journey engine",
    text: "A state-machine frontend that renders each setup step on the fly, handles branching flows and picks up where you left off across sessions.",
    stat: { value: "3,000+", label: "connections onboarded, 600+ syncing live" },
    aside: "And yes, the back button works.",
  },
  {
    sfx: "BEEP!",
    title: "Sync Health dashboard",
    text: "Observability for every HRMS and SFTP sync, with threshold-based alerts so support hears about problems before customers do.",
    stat: { value: "36%", label: "fewer tickets in one quarter, 50% faster fixes" },
    aside: "Spoiler: it was the cache.",
  },
  {
    sfx: "SWOOSH",
    title: "Self-serve CSV ingestion",
    text: "Upload, map columns, edit in the grid and let rule-based validation catch bad rows before they land.",
    stat: { value: "25–40 h", label: "of manual cleanup saved every week" },
    aside: "Spreadsheets: 40% data, 60% merged cells.",
  },
];

export const tartanExtras = [
  {
    title: "The data layer",
    text: "React Query plus a shared, fully typed API client with silent token refresh, so sessions never drop mid-task.",
  },
  {
    title: "Real-time notifications",
    text: "One WebSocket service with heartbeats, jittered exponential-backoff reconnects, visibility-aware connects and deduplicated toasts.",
  },
  {
    title: "The design system",
    text: "A themeable component library that lets one codebase ship a branded console to every client.",
  },
  {
    title: "Roles and permissions",
    text: "Five roles, with route guards and navigation that only shows what each person is allowed to use.",
  },
  {
    title: "The HyperSync console",
    text: "The dashboard where companies connect HRMS, accounting and CRM tools, then watch connections, sync logs, reports and webhooks in one place.",
  },
];

export const sideQuest = {
  name: "React Architect",
  where: "VS Code Marketplace",
  stack: ["TypeScript", "VS Code Extension API", "Node.js"],
  text: "A VS Code extension that scaffolds React, Vite and TypeScript projects, generates code that follows each project's own conventions, and enforces its architecture. A checker built on the TypeScript compiler flags bad imports as you type, offers one-click fixes and runs in CI with GitHub annotations.",
};

export const characterSheet = {
  stats: [
    { label: "Occupation", value: "Senior Software Engineer, Tartan" },
    { label: "Base", value: "Gurugram, India" },
    { label: "Signature move", value: "A whole product in one script tag" },
    { label: "Catchphrase", value: "\u201cWorks on my machine.\u201d Then I make it work on yours." },
    { label: "Weakness", value: "Safari's date picker" },
  ],
  moves: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Java", "Python", "HTML", "CSS"] },
    { group: "Frontend", items: ["React", "Next.js", "React Query", "Zustand", "Redux Toolkit", "Tailwind", "Chakra UI", "Material UI", "shadcn/ui"] },
    { group: "Backend", items: ["Node.js", "Express", "FastAPI", "MongoDB", "MySQL"] },
    { group: "Everything else", items: ["REST", "WebSockets", "OAuth 2.0", "JWT", "Vite", "Git", "Firebase", "AWS S3, CloudFront, CodeBuild", "Amplitude"] },
  ],
};

// Chronological, oldest first.
export const origin = [
  { year: "2019", title: "JKG International School", detail: "CBSE Class XII, 94%", joke: "Relatives: “and the other 6%?”" },
  {
    year: "2019–22",
    title: "Dyal Singh College, University of Delhi",
    detail: "BSc (Hons) Computer Science, CGPA 8.446",
    joke: "Picked computer science. Reason: majboori. See the bonus chapter.",
  },
  {
    year: "2022–24",
    title: "Vivekananda Institute of Professional Studies",
    detail: "Master of Computer Applications, CGPA 8.595",
    joke: "Two more years. Still can't explain her job to relatives.",
  },
  { year: "Feb 2024", title: "Joins Tartan", detail: "Frontend Engineer Intern", joke: "First PR. First “LGTM”. Screenshotted it." },
  { year: "Sep 2024", title: "Goes full time", detail: "Software Engineer", joke: "They kept her. Plot armour." },
  {
    year: "Apr 2026",
    title: "Levels up",
    detail: "Senior Software Engineer",
    joke: "Now explains useEffect to others. Still doesn't trust it.",
  },
];

export const originNarration = {
  caption: "Previously…",
  text: "A girl who wanted to draw, paint and see the world. Then life said one word: majboori.",
  sfx: "TAP TAP TAP",
};

/* ── Chapter 6: Extras (番外編), the bonus pages at the back of the volume ── */
// Everything here is from Priyanka; the stat numbers are jokes, edit freely.

export type DataField = { label: string; value: string; edit?: string };

export const dataFile: { fields: DataField[]; stats: { label: string; value: number }[] } = {
  fields: [
    { label: "Hometown", value: "Ghaziabad, Uttar Pradesh" },
    { label: "Fuel", value: "Ramen. Chai is a supporting character." },
    { label: "Catchphrase", value: "“It is what it is.”" },
    { label: "Natural enemy", value: "Animals. All of them. Yes, even that one." },
    { label: "Powered by", value: "Majboori (Hindi for “no other option”). See the comic." },
    { label: "Levelling up", value: "Working with AI. It says it's going great." },
    { label: "Cares about", value: "Politics and women's rights. Will bring them up at dinner." },
    // the editor's red pen crosses out the value and writes the correction
    { label: "Self-assessment", value: "“Very basic.”", edit: "The rest of this file disagrees." },
  ],
  stats: [
    { label: "Mandala symmetry", value: 10 },
    { label: "Ramen capacity", value: 11 },
    { label: "Wanderlust", value: 9 },
    { label: "K-drama self-control", value: 2 },
    { label: "Courage around animals", value: 1 },
  ],
};

export const offTheClock = [
  {
    sfx: "SKRITCH",
    title: "Drawing",
    text: "Sketchbooks over screens, whenever the laptop lets her go.",
    aside: "Can draw a perfect circle. Can't find her pen.",
  },
  {
    sfx: "SPLAT!",
    title: "Painting",
    text: "Acrylics, watercolours, whatever's open on the table.",
    aside: "Mostly on the canvas.",
  },
  {
    sfx: "TAP TAP",
    title: "Mandalas",
    text: "Hours of tiny, symmetrical, deeply calming lines.",
    aside: "The only thing she centres more carefully than a div.",
  },
  {
    sfx: "WHOOSH",
    title: "Travel",
    text: "New cities, old streets, far too many photos.",
    aside: "Window seat or no seat.",
  },
];

export const watchlist = [
  { title: "Your Name", kind: "Film", note: "The sky in this one lives rent-free in her head." },
  { title: "A Silent Voice", kind: "Film", note: "Cried. Recommends it anyway." },
  { title: "I Want to Eat Your Pancreas", kind: "Film", note: "Yes, that's the real title. Bring tissues." },
  { title: "Death Note", kind: "Series", note: "Also keeps a notebook. Hers is full of TODOs." },
  { title: "K-dramas", kind: "Ongoing", note: "“Just one episode.” Narrator: it was not one episode." },
];

// a four-panel comic (yonkoma): how she got into coding
export const yonkoma = [
  { caption: "Teen me, choosing a career.", bubble: "Artist? Traveller? Professional mandala person?" },
  { caption: "Life, replying:", sfx: "MAJBOORI", note: "(Hindi: no other option whatsoever)" },
  { caption: "Learning to code, reluctantly.", code: "useEffect ran twice.\nWhy.\nWHY." },
  { caption: "Senior engineer now. Still paints on weekends.", bubble: "Plot twist: I like it." },
];

export const postscript = "P.S. Ramen recommendations in Gurugram are also accepted as a way to say hi.";

/* ── Her own work, taped into the drafts (images in src/assets/personal) ── */
// size: how much of the row a piece takes (defaults to its own aspect ratio,
// which makes every photo in a row the same height)
export type Piece = { img: string; title: string; caption: string; size?: number };
export type Exhibit = {
  id: string;
  title: string;
  note: string;
  ed: string;
  me: string;
  pieces: Piece[];
};

export const exhibits: Exhibit[] = [
  {
    id: "exhibit-a",
    title: "Exhibit A: the mandalas",
    note: "actual pages, not code",
    ed: "Ed: wait, these are drawn by hand?",
    me: "→ every single dot. ask my wrist.",
    pieces: [
      { img: "mandala-round", title: "The round one", caption: "One weekend, one pen, zero mistakes she'll admit to." },
      { img: "mandala-quarter", title: "A quarter mandala", caption: "The other three quarters are implied." },
      { img: "mandala-many", title: "Mandala crowd", caption: "Ran out of page. Did not run out of mandalas." },
    ],
  },
  {
    id: "exhibit-b",
    title: "Exhibit B: pencil & pastel",
    note: "also by hand",
    ed: "Ed: we print in black and white!!",
    me: "→ not this page.",
    pieces: [
      { img: "portrait", title: "Pencil fan art", caption: "He knows nothing. She knew shading.", size: 0.8 },
      { img: "pastels", title: "Mid-mess", caption: "The pastels did not survive. The field did.", size: 1.05 },
      { img: "sunset", title: "Oil pastel sunset", caption: "The real sunset was less committed.", size: 0.85 },
    ],
  },
  {
    id: "field-trips",
    title: "Field trips",
    note: "locations classified",
    ed: "Ed: where was this?",
    me: "→ the mountains. that's all you're getting.",
    pieces: [
      { img: "trip-pines", title: "Trees", caption: "Taller than her to-do list. Barely." },
      { img: "trip-range", title: "Golden hour", caption: "Took forty photos. This is the one." },
      { img: "trip-sun", title: "The sun", caption: "Showing off, as usual." },
    ],
  },
];
