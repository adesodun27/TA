// Everything written on the site lives here, so you can change words and links without touching the design.
// A link set to null hides its button.

export const me = {
  name: 'Titilope Adesodun',
  short: 'Titilope',
  role: 'Frontend developer, growing into full-stack',
  pitch:
    'I build fast websites and web apps with Next.js, Supabase and AI, for businesses that want to look good online and teams that need tools that work.',
  place: 'Ile-Ife, Nigeria',
  email: 'adesoduntitilope05@gmail.com',
  whatsapp: null as string | null, // ← e.g. '2348012345678' (country code, no +)
  github: 'https://github.com/adesodun27',
  linkedin: 'https://www.linkedin.com/in/titilope-adesodun',
  x: 'https://x.com/TitilopeAd6040',
  resume: 'https://drive.google.com/file/d/1_L9pe2PRJGmdVXHbpDVtdFEjqrld1Tvv/view?usp=drive_link',
};

export type Project = {
  slug: string;          // also the screenshot name: public/work/<slug>.jpg
  name: string;
  what: string;          // one line: what it is
  story: string;         // what it does and what you did
  stack: string[];
  live: string | null;
  code: string | null;
  note?: string;         // shown when there's no live link
};

/** What you're building now: shown big. */
export const featured: Project[] = [
  {
    slug: 'hub',
    name: 'Titilope Hub',
    what: 'The app I run my school and my brand from.',
    story:
      'A phone-first web app I use every day. It turns one file into a week of planned posts and stories, checks captions against the brand’s rules, keeps a media library that attaches files to the right post by itself, records lectures that survive a closed tab, and has an AI tutor that explains a photo of the board step by step.',
    stack: ['Next.js', 'Supabase', 'Postgres triggers', 'Gemini API', 'PWA', 'Web Push'],
    live: null,
    code: null,
    note: 'Private app. Ask me for a demo.',
  },
  {
    slug: 'tunza',
    name: 'Tunza',
    what: 'Gifts you open on your phone.',
    story:
      'My own brand. You turn a birthday or Christmas into one link with your photos, notes from friends and a letter. I built the product and I run its content, launches and ambassador programme.',
    stack: ['Web app', 'Brand', 'Growth'],
    live: 'https://tunzagifts.com',
    code: null,
  },
  {
    slug: 'menu',
    name: 'Menu app',
    what: 'QR menus and table ordering for restaurants.',
    story:
      'Guests scan the code on their table, see the menu and order without waiting for a waiter. Each restaurant sets its own name, colours and dishes, and sees orders come in live.',
    stack: ['Next.js', 'Supabase', 'Realtime'],
    live: null,
    code: null,
    note: 'In progress. Launching soon.',
  },
];

/** Earlier builds, where the learning happened. Screenshots are in public/work. */
export const earlier: Project[] = [
  {
    slug: 'homyz', name: 'Homyz', what: 'Full-stack real estate app',
    story: 'Property listings, sign-in and search. My first full-stack React project.',
    stack: ['React', 'Node', 'Auth'],
    live: 'https://real-estate-ten-gamma.vercel.app/', code: 'https://github.com/adesodun27/Real-Estate',
  },
  {
    slug: 'nike', name: 'Nike', what: 'Product landing page',
    story: 'A responsive shoe page that taught me Tailwind and component thinking.',
    stack: ['React', 'Tailwind'],
    live: 'https://tailwind-nine-sigma.vercel.app/', code: 'https://github.com/adesodun27/tailwind',
  },
  {
    slug: 'acme', name: 'Acme Web Design', what: 'Agency website',
    story: 'Rebuilt from a reference site to practise layout and responsive CSS.',
    stack: ['HTML', 'CSS'],
    live: 'https://acme-web-design-two.vercel.app', code: 'https://github.com/adesodun27/acme-web-design',
  },
  {
    slug: 'jewelry', name: 'Luxury Jewelry', what: 'Brand landing page',
    story: 'A Coursera assignment for a jewelry brand, designed and built from scratch.',
    stack: ['HTML', 'CSS'],
    live: 'https://cousera-project-eta.vercel.app/', code: 'https://github.com/adesodun27/cousera-project',
  },
  {
    slug: 'todo', name: 'Todo', what: 'Task app',
    story: 'Add, finish and count your tasks. Where I got comfortable with JavaScript.',
    stack: ['JavaScript', 'CSS'],
    live: 'https://todoapp-wheat-omega.vercel.app/', code: 'https://github.com/adesodun27/todoapp',
  },
];

/** For clients. */
export const services = [
  {
    name: 'Business websites',
    detail: 'A fast site with your own link that looks right on every phone.',
    gets: ['Menus, catalogues or booking', 'WhatsApp and Instagram buttons', 'Shows up on Google'],
  },
  {
    name: 'Web apps and dashboards',
    detail: 'The tool your team keeps asking for, with logins and a real database.',
    gets: ['Sign-in and user roles', 'Payments with Paystack', 'Admin pages and reports'],
  },
  {
    name: 'Fixes and redesigns',
    detail: 'Make the site you already have faster, cleaner and easier to use.',
    gets: ['Speed and mobile fixes', 'Broken forms and links', 'A fresh look'],
  },
];

export const steps = [
  { name: 'Tell me what you need', detail: 'Send a message on WhatsApp or email. A short chat is enough to start.' },
  { name: 'Get a plan and a price', detail: 'I reply with what I’ll build, how long it takes and what it costs.' },
  { name: 'Watch it come together', detail: 'You see progress every week, ask for changes, then we launch.' },
];

export const about = [
  'I’m Titilope, a Software Engineering student at Obafemi Awolowo University, Ile-Ife. I started with HTML and CSS, taught myself React from YouTube, and now build full apps with a database, logins and AI.',
  'I like products that people actually use. Titilope Hub runs my school week and my brand. Tunza is a gift people send to the people they love. I build things for myself first, then for clients.',
];

export const stack = [
  { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Supabase', 'Postgres', 'Node.js', 'REST APIs'] },
  { group: 'AI and tools', items: ['Gemini API', 'Git and GitHub', 'Vercel'] },
];

export const now =
  'In 200 level, shipping on weekends. Open to internships, freelance projects and teams building for African users.';
