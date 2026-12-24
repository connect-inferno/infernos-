/* ─────────────────────────────────────────────────────────────
   Site content. Every section reads from here, so copy changes
   never require touching layout or animation code.
───────────────────────────────────────────────────────────── */

export const CONTACT = {
  email: "contact@infernos.co.in",
  whatsapp: "https://wa.me/917774942956",
  instagram: "https://www.instagram.com/infernos.it/",
  linkedin: "https://www.linkedin.com/company/infernos-it-solutions/",
  maps: "https://maps.app.goo.gl/wiWJZhKQf5K1g8rE6",
  city: "Sangli, Maharashtra, India",
};

export interface Project {
  title: string;
  category: string;
  desc: string;
  features: string[];
  link: string;
  cover: string;
  domain: string;
  year: string;
  /** Optional label shown on the cover, to spotlight a project */
  tag?: string;
}

export const projects: Project[] = [
  {
    title: "Neha Jadhav & Architects",
    category: "Architecture · Interiors",
    desc: "Portfolio website for an architecture and interior design studio in Sangli, where visitors explore homes, interiors and offices room by room.",
    cover: "/covers/nehajadhav.webp",
    link: "https://www.nehajadhavarchitects.in/",
    domain: "nehajadhavarchitects.in",
    features: ["Room-by-room project galleries", "Enquiries by form or WhatsApp", "Easy to browse on any phone"],
    year: "2026",
    tag: "Latest project",
  },
  {
    title: "Suyog Motors",
    category: "Automobile · Used cars",
    desc: "Showroom website for a certified used-car dealer in Sangli, where buyers browse inspected cars and book a visit online.",
    cover: "/covers/suyog.webp",
    link: "https://suyogmotors.in/",
    domain: "suyogmotors.in",
    features: ["Inspected used-car listings", "Online visit booking", "Fast, mobile-first browsing"],
    year: "2026",
  },
  {
    title: "Stylux",
    category: "SaaS · Salon management",
    desc: "Salon management app built for how Indian salons run — GST billing, client dues, staff attendance and payroll, stock alerts and automatic WhatsApp reminders.",
    cover: "/covers/stylux.webp",
    link: "https://stylux.infernos.co.in/",
    domain: "stylux.infernos.co.in",
    features: ["GST billing & numbered invoices", "Staff attendance, payroll & commission", "Automatic WhatsApp reminders"],
    year: "2026",
  },
  {
    title: "1stReply",
    category: "Android app · Automation",
    desc: "Android app that texts every caller your own message the moment a call ends — in Marathi or English, running in the background with quiet hours and per-contact replies.",
    cover: "/covers/1streply.webp",
    link: "https://1streply.infernos.co.in/",
    domain: "1streply.infernos.co.in",
    features: ["Auto SMS after every call", "Marathi & English messages", "Quiet hours, limits & blacklist"],
    year: "2026",
  },
  {
    title: "Yashraj Business Group",
    category: "Corporate · Job portal",
    desc: "Premium architectural business solutions, job portals, and professional services.",
    cover: "/covers/yashraj.webp",
    link: "https://www.yashrajbusinessgroup.com/",
    domain: "yashrajbusinessgroup.com",
    features: ["Premium architectural solutions", "Integrated job portal", "Professional services showcase"],
    year: "2026",
  },
  {
    title: "Prerna Sarees",
    category: "E-commerce",
    desc: "E-commerce platform for a saree brand — full catalog, category browsing and a fast, mobile-first shopping flow.",
    cover: "/covers/prernasarees.webp",
    link: "https://prernasaree.com/",
    domain: "prernasaree.com",
    features: ["Product catalog with rich visuals", "Category-based browsing", "Optimized for mobile shoppers"],
    year: "2026",
  },
  {
    title: "Shubharambh Events",
    category: "Events · Lead gen",
    desc: "Event management site showcasing services and past events, built to convert visitors into inquiries.",
    cover: "/covers/shubharambh.webp",
    link: "https://www.shubharambhevents.co.in/",
    domain: "shubharambhevents.co.in",
    features: ["Service showcase with media", "Inquiry-optimized layout", "Responsive across devices"],
    year: "2025",
  },
  {
    title: "Muscle Build Nutrition",
    category: "E-commerce · Fitness",
    desc: "Performance-focused supplement store with structured product data and a fast purchase path.",
    cover: "/covers/mb.webp",
    link: "https://www.musclebuildnutrition.co.in/",
    domain: "musclebuildnutrition.co.in",
    features: ["Detailed supplement catalog", "Fast browsing & checkout flow", "Clear category navigation"],
    year: "2025",
  },
  {
    title: "E-Tech Elevators",
    category: "Corporate · Industrial",
    desc: "Modern elevator solutions company based in Pune — a professional corporate site showcasing products, installations and after-sales services.",
    cover: "/covers/etech.webp",
    link: "https://www.e-techelevators.com/",
    domain: "e-techelevators.com",
    features: ["Product & solutions showcase", "Installation & service listings", "Corporate inquiry flow"],
    year: "2026",
  },
  {
    title: "Natural Photo Studios",
    category: "Portfolio · Booking",
    desc: "Elegant photography studio website for Sangli's premium studio — showcasing portfolios, services, and a seamless booking experience.",
    cover: "/covers/natural.webp",
    link: "https://www.naturalphotostudios.in/",
    domain: "naturalphotostudios.in",
    features: ["Portfolio showcase with rich visuals", "Studio services & packages", "Booking & inquiry flow"],
    year: "2026",
  },
  {
    title: "Samarth Security Services",
    category: "Corporate · Services",
    desc: "Premier security & facility management solutions provider in Sangli — showcasing trained guards, armed security, housekeeping, and seamless inquiry workflows.",
    cover: "/covers/samarth.webp",
    link: "https://samarthsecurityservices.gadadegroup.in/",
    domain: "samarthsecurityservices.gadadegroup.in",
    features: ["Security & gunman services showcase", "Facility housekeeping solutions", "Direct WhatsApp & call inquiries"],
    year: "2026",
  },
  {
    title: "Noble Security Services",
    category: "Corporate · Trust",
    desc: "Professional security services company in Sangli — conveying trust, authority and reliability with a clean corporate web presence.",
    cover: "/covers/noble.webp",
    link: "https://www.noblesecurityservices.com/",
    domain: "noblesecurityservices.com",
    features: ["Corporate service showcase", "Trust-focused design", "Contact & inquiry system"],
    year: "2026",
  },
  {
    title: "Developer Portfolio",
    category: "Portfolio · Motion",
    desc: "Interactive developer portfolio with video previews, smooth animations and a component-based architecture.",
    cover: "/covers/portfolio.webp",
    link: "https://amit-lad-portfolio-dev.vercel.app/",
    domain: "vercel.app",
    features: ["Video & image project previews", "Modern animated UI", "Scalable component architecture"],
    year: "2025",
  },
];

export interface Service {
  title: string;
  description: string;
  tags: string[];
  /** Our own work that shows this service, revealed beside the open title */
  image: string;
}

export const services: Service[] = [
  {
    title: "Web platforms",
    image: "/covers/yashraj.webp",
    description: "Full-stack web applications with clean architecture, fast load times and infrastructure that scales with your traffic.",
    tags: ["React", "Next.js", "Node.js", "APIs"],
  },
  {
    title: "Mobile apps",
    image: "/covers/1streply.webp",
    description: "Native and cross-platform mobile apps with smooth performance and store-ready quality on iOS and Android.",
    tags: ["Flutter", "iOS", "Android", "Firebase"],
  },
  {
    title: "UI / UX design",
    image: "/covers/natural.webp",
    description: "Interfaces designed around real user behaviour — wireframes, prototypes and design systems that convert.",
    tags: ["Research", "Prototypes", "Design systems", "3D & motion"],
  },
  {
    title: "E-commerce",
    image: "/covers/prernasarees.webp",
    description: "Storefronts with catalog management, payments and order flows — proven across fashion, fitness and retail clients.",
    tags: ["Catalogs", "Payments", "Checkout", "Inventory"],
  },
  {
    title: "Digital transformation",
    image: "/covers/stylux.webp",
    description: "We modernize legacy workflows into reliable digital systems — from inventory scanning to patient records.",
    tags: ["Automation", "Dashboards", "Integrations", "Barcode"],
  },
  {
    title: "Maintenance & support",
    image: "/covers/etech.webp",
    description: "Post-launch monitoring, updates and continuous improvement so the product you ship keeps getting better.",
    tags: ["Monitoring", "Updates", "SEO", "Hosting"],
  },
];

export interface Phase {
  num: string;
  /** Short stage label shown under the big number */
  name: string;
  heading: string;
  description: string;
  /** What the client gets at this step */
  deliverables: string[];
  /** One reassuring line at the bottom of the card */
  note: string;
}

export const phases: Phase[] = [
  {
    num: "01",
    name: "Understand",
    heading: "Getting to know your business",
    description:
      "We start by listening. We learn how your business works day to day and where you want to go. Then we suggest the solutions that fit you best.",
    deliverables: ["More growth", "Happier customers", "Less stress for you", "Run your business from anywhere"],
    note: "This first meeting is completely free.",
  },
  {
    num: "02",
    name: "Demo",
    heading: "A free demo, before you decide",
    description:
      "We make a demo of your software, free of cost, so you can see how it will look and work. Take your time. You can say yes, ask for changes, or simply pass on it.",
    deliverables: ["Free demo", "Our past work", "2–3 quotations to choose from"],
    note: "If you like it, we share 2–3 quotations made for your needs.",
  },
  {
    num: "03",
    name: "Build",
    heading: "Building your software",
    description:
      "Once you choose a plan, we start building. We keep you updated along the way, so you always know how your software is coming along.",
    deliverables: ["Full development", "Regular updates", "Everything we agreed on"],
    note: "Work begins with the first instalment.",
  },
  {
    num: "04",
    name: "Test",
    heading: "Testing and care",
    description:
      "We test everything on different phones and computers, so it works just as planned. If we find a problem, we fix it. You also get free changes for a while after launch.",
    deliverables: ["Tested on all devices", "Bug fixes", "1–6 months of free changes"],
    note: "You pay the final amount only when you are fully happy.",
  },
  {
    num: "05",
    name: "Grow",
    heading: "Growing together",
    description:
      "Our work does not end at launch. We stay with you for support, suggest updates that fit your budget, and share ideas for new software that can help you grow.",
    deliverables: ["Long-term support", "Updates within your budget", "New software ideas"],
    note: "We stay with you as your business grows.",
  },
];

export const techGroups: { label: string; items: string[] }[] = [
  { label: "Frontend", items: ["Flutter", "React", "TypeScript", "Next.js", "Vite", "Tailwind", "Three.js", "GSAP"] },
  { label: "Backend", items: ["Node.js", "Express", "Python", "REST APIs", "WebSockets"] },
  { label: "Data", items: ["MongoDB", "PostgreSQL", "Firebase", "Redis"] },
  { label: "Deploy", items: ["Vercel", "AWS", "Docker", "Git", "CI/CD"] },
];

/** Industries we have built for, each with a real client from our work */
export const industries: { name: string; client: string }[] = [
  { name: "Automobile", client: "Suyog Motors" },
  { name: "Fashion & sarees", client: "Prerna Sarees" },
  { name: "Fitness & nutrition", client: "Muscle Build Nutrition" },
  { name: "Salons & beauty", client: "Stylux" },
  { name: "Events", client: "Shubharambh Events" },
  { name: "Photography", client: "Natural Photo Studios" },
  { name: "Elevators & industry", client: "E-Tech Elevators" },
  { name: "Security services", client: "Samarth & Noble Security" },
  { name: "Architecture & careers", client: "Yashraj Business Group" },
  { name: "Plants & nursery", client: "Mayur Nursery" },
  { name: "Healthcare", client: "MediCore" },
];

/** Counted from the lists above, so the numbers always match the rest of the site */
export const stats = [
  { target: projects.length, suffix: "", label: "Projects delivered", note: "Websites, apps and online stores" },
  { target: industries.length, suffix: "", label: "Industries served", note: "From retail to healthcare" },
  { target: 2, suffix: "", label: "Products of our own", note: "Stylux and 1stReply" },
  { target: 2, suffix: "+", label: "Years in business", note: "Based in Sangli" },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  logo: string;
  result: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: "The e-commerce platform for our nursery has transformed our business. Online sales have increased by 300% since launch. The team understood our needs perfectly.",
    name: "Mayur Koli",
    role: "Owner",
    company: "Mayur Nursery",
    logo: "/mayur.png",
    result: "+300% online sales",
  },
  {
    quote: "The barcode scanning solution has streamlined our inventory management completely. The integration with our existing systems was flawless. Excellent technical skills and support.",
    name: "Sarah Kumar",
    role: "IT Director",
    company: "MGTech Systems",
    logo: "/mg_logo.png",
    result: "Flawless system integration",
  },
  {
    quote: "A modern healthcare platform that redefines convenience by bringing appointments, records, and care into one intelligent system.",
    name: "Dr. Akshay B. Pawar",
    role: "Owner, Doctor",
    company: "MediCore",
    logo: "/medicore.png",
    result: "Unified patient platform",
  },
];

export interface Member {
  id: string;
  name: string;
  role: string;
  avatar: string;
  color: string;
  bio: string;
  stats: { label: string; value: number }[];
}

export const team: Member[] = [
  {
    id: "p1",
    name: "Shreyash",
    role: "The Logic Sovereign",
    avatar: "/shreyas1.png",
    color: "#ff6a2b",
    bio: "Supreme authority over systems, architecture, and technical decisions. Commands APIs, databases, and infrastructure while forging the logic that powers every project.",
    stats: [
      { label: "Architecture", value: 100 },
      { label: "Leadership", value: 95 },
      { label: "Logic Mastery", value: 99 },
    ],
  },
  {
    id: "p2",
    name: "Amit",
    role: "All Rounder / Unrivaled",
    avatar: "/amit1.png",
    color: "#ff3d1a",
    bio: "The undisputed master of every stack. Best in everything, with no competition anywhere near. Passive skill: Absolute Domination.",
    stats: [
      { label: "Logic", value: 100 },
      { label: "Speed", value: 100 },
      { label: "Power", value: 100 },
    ],
  },
  {
    id: "p3",
    name: "Sai",
    role: "The Tri-Realm Sorceress",
    avatar: "/sai1.png",
    color: "#ffc36b",
    bio: "Master of the three domains: Frontend, Backend, and Mobile. Why specialize in one realm when you can build the entire universe?",
    stats: [
      { label: "Backend", value: 97 },
      { label: "Frontend", value: 94 },
      { label: "Mobile", value: 99 },
    ],
  },
  {
    id: "p4",
    name: "Yogini",
    role: "The Service Sorceress",
    avatar: "/yogini1.png",
    color: "#ff8c42",
    bio: "Conjures APIs and orchestrates complex systems with arcane precision. Ultimate move: Connecting services so seamlessly that they appear to communicate by magic.",
    stats: [
      { label: "API Mastery", value: 100 },
      { label: "System Design", value: 97 },
      { label: "Backend Magic", value: 99 },
    ],
  },
  {
    id: "p5",
    name: "Atharva",
    role: "The Visual Alchemist",
    avatar: "/atharv.png",
    color: "#ffb347",
    bio: "Crafts immersive 3D experiences and stunning user interfaces. Merges art with technology to bring digital environments to life. Passive skill: 'Spatial Awareness'.",
    stats: [
      { label: "UI/UX Design", value: 98 },
      { label: "3D Modeling", value: 95 },
      { label: "Aesthetics", value: 97 },
    ],
  },
  {
    id: "p6",
    name: "Soham",
    role: "Frontend Wizard",
    avatar: "/soham1.png",
    color: "#ff5500",
    bio: "Guardian of smooth interactions and flawless interfaces. Wields React, CSS, and animations to craft legendary user journeys. Passive skill: 'Pixel Perfect Precision'.",
    stats: [
      { label: "UI Design", value: 96 },
      { label: "Creativity", value: 92 },
      { label: "Responsiveness", value: 98 },
    ],
  },
  {
    id: "p7",
    name: "Sarthak",
    role: "Vision Architect",
    avatar: "/sarthak.png",
    color: "#ffa020",
    bio: "Dreams in startups, trains in AI, and treats every obstacle as a side quest. Known for turning late-night ideas into real-world projects. Passive skill: 'Infinite Grind' — gains momentum while others log off.",
    stats: [
      { label: "Innovation", value: 97 },
      { label: "Persistence", value: 99 },
      { label: "Learning Speed", value: 94 },
    ],
  },
];

/**
 * Same order for everyone on a given (UTC) day, different each day —
 * so no one permanently owns the first slot.
 */
export const dailyShuffle = <T,>(items: T[]): T[] => {
  const today = new Date();
  const seed = today.getUTCFullYear() * 10000 + (today.getUTCMonth() + 1) * 100 + today.getUTCDate();
  let s = Math.imul(seed ^ 0x6c078965, 1812433253) >>> 0;
  const random = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

export const navLinks = [
  { label: "Work", id: "work" },
  { label: "Services", id: "services" },
  { label: "Process", id: "process" },
  // { label: "Team", id: "team" },
  { label: "Contact", id: "contact" },
];
