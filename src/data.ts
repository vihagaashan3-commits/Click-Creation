export type Project = {
  id: string;
  title: string;
  category: "Web Design" | "Graphic Design" | "App Design";
  sector: string;
  description: string;
  deliverables: string[];
  focus: string;
  accent: string;
  image: string;
};

export const projects: Project[] = [
  {
    id: "nova",
    title: "Nova Bank",
    category: "App Design",
    sector: "Fintech",
    description:
      "A mobile banking concept designed to make everyday finances feel calm, clear and easy to navigate.",
    deliverables: [
      "UX Strategy",
      "iOS & Android UI",
      "Design System",
      "Motion Prototypes",
    ],
    focus: "Clear everyday finance",
    accent: "#2438ff",
    image: "/images/work-nova.jpg",
  },
  {
    id: "krush",
    title: "Krush Records",
    category: "Graphic Design",
    sector: "Music",
    description:
      "A record label identity concept combining bold typography, striking color and expressive print design.",
    deliverables: [
      "Brand Identity",
      "Vinyl Art Direction",
      "Poster Series",
      "Print Production",
    ],
    focus: "A distinctive visual identity",
    accent: "#f13a17",
    image: "/images/work-krush.jpg",
  },
  {
    id: "terra",
    title: "Terra OS",
    category: "Web Design",
    sector: "Climate Tech",
    description:
      "A climate-tech dashboard and website concept that turns complex information into a clear, engaging story.",
    deliverables: [
      "Marketing Site",
      "Dashboard UI",
      "Data Visualization",
      "Front-end Build",
    ],
    focus: "Data made approachable",
    accent: "#3d7a2a",
    image: "/images/work-terra.jpg",
  },
  {
    id: "Ayu",
    title: "Ayu Beauty care",
    category: "Graphic Design",
    sector: "Cosmetics",
    description:
      "A natural hair care packaging concept using custom Sinhala lettering, rich botanical greens and herbal leaf illustration.",
    deliverables: [
      "Packaging System",
      "Custom Lettering",
      "Illustration",
      "Retail Rollout",
    ],
    focus: "Packaging with personality",
    accent: "#f13a17",
    image: "/images/work-mochi.jpg",
  },
  {
    id: "pulse",
    title: "Pulse",
    category: "App Design",
    sector: "Health & Fitness",
    description:
      "A fitness app concept that turns workout data into a motivating and intuitive daily experience.",
    deliverables: [
      "Product Design",
      "iOS UI",
      "Wearable Screens",
      "Design Tokens",
    ],
    focus: "A more motivating workout",
    accent: "#f13a17",
    image: "/images/work-pulse.jpg",
  },
  {
    id: "arc",
    title: "Arc Journal",
    category: "Web Design",
    sector: "Editorial",
    description:
      "An editorial website concept bringing magazine-inspired typography and expressive layouts to the screen.",
    deliverables: [
      "Editorial Design",
      "CMS Design",
      "Art Direction",
      "React Build",
    ],
    focus: "Editorial storytelling",
    accent: "#2438ff",
    image: "/images/work-arc.jpg",
  },
];

export type Service = {
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    index: "01",
    title: "Web Design",
    tagline: "From strategy to ship",
    description:
      "Sites that load fast, read beautifully and are impossible to mistake for a template. Strategy, design and front-end build under one roof — no hand-offs, no lost-in-translation.",
    deliverables: [
      "Marketing sites",
      "E-commerce",
      "Web apps",
      "Design systems",
      "Webflow / React builds",
    ],
  },
  {
    index: "02",
    title: "Graphic Design",
    tagline: "Identity with a spine",
    description:
      "Identities, campaigns and print with a point of view — from a logo that survives life as a favicon to a poster that stops traffic. If it gets printed, we obsess over the ink.",
    deliverables: [
      "Brand identity",
      "Packaging",
      "Campaign art",
      "Editorial & print",
      "Custom lettering",
    ],
  },
  {
    index: "03",
    title: "App Design",
    tagline: "Products people keep",
    description:
      "Product design for iOS, Android and the web — interfaces people genuinely enjoy using, backed by systems your developers will enjoy building on. Research first, pixels second.",
    deliverables: [
      "UX research & flows",
      "iOS / Android UI",
      "Prototyping",
      "Design tokens",
      "Usability testing",
    ],
  },
  {
    index: "04",
    title: "Motion & Interaction",
    tagline: "The difference-maker",
    description:
      "The gap between a page and an experience. We choreograph how your product moves, reveals and responds — because the feel is the brand, not the logo.",
    deliverables: [
      "Micro-interactions",
      "Scroll choreography",
      "Lottie animation",
      "Brand motion language",
      "3D & WebGL",
    ],
  },
];

export const steps = [
  {
    num: "01",
    title: "Discover",
    span: "Research",
    copy: "We get to know your goals, your audience and the idea behind your project before making a single design decision.",
  },
  {
    num: "02",
    title: "Define",
    span: "Strategy",
    copy: "Together we shape a clear direction, define what matters and map out a creative approach that fits your goals.",
  },
  {
    num: "03",
    title: "Design",
    span: "Creative",
    copy: "Ideas become visuals, interfaces and prototypes. We refine the details together until everything feels just right.",
  },
  {
    num: "04",
    title: "Deliver",
    span: "Launch",
    copy: "We bring the finished work to life and prepare the assets or handoff you need to take the next step with confidence.",
  },
];

export const principles = [
  {
    copy: "Design should do more than look good. It should give people a reason to remember you.",
    title: "Bold by design",
  },
  {
    copy: "Thoughtful experiences start with listening, asking the right questions and designing for real people.",
    title: "People first",
  },
  {
    copy: "From the first sketch to the final screen, every detail is a chance to make something feel special.",
    title: "Craft in every detail",
  },
  {
    copy: "Great ideas get better together. The best work always starts with a conversation.",
    title: "Better together",
  },
];

export const marqueeWords = [
  "Web Design",
  "Brand Identity",
  "App Design",
  "Packaging",
  "Art Direction",
  "Motion",
  "Design Systems",
  "Editorial",
];

export type PricingPlan = {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Spark",
    price: "$490",
    tagline: "One sharp page to get started.",
    features: [
      "1-page website design",
      "Mobile-first layout",
      "Copy polish",
      "2 revision rounds",
      "1-week delivery",
    ],
    cta: "Start with Spark",
  },
  {
    name: "Studio",
    price: "$1,200",
    tagline: "A small site with a big voice.",
    features: [
      "Up to 5 custom pages",
      "Custom art direction",
      "CMS setup",
      "Basic SEO",
      "3 revision rounds",
    ],
    cta: "Book Studio",
  },
  {
    name: "Brand",
    price: "$2,400",
    tagline: "An identity people remember.",
    features: [
      "Logo & identity system",
      "Color & typography palette",
      "Brand guidelines",
      "Social & print templates",
      "4 revision rounds",
    ],
    cta: "Build my brand",
  },
  {
    name: "Product",
    price: "$4,800",
    tagline: "Websites & apps people love using.",
    features: [
      "Web or app design",
      "UX flows & wireframes",
      "Interactive prototype",
      "Design system",
      "Developer handoff",
    ],
    cta: "Choose Product",
    featured: true,
  },
  {
    name: "Signature",
    price: "Custom",
    tagline: "A full creative partnership.",
    features: [
      "Everything in Product",
      "Motion & 3D direction",
      "Campaign design",
      "Ongoing design support",
      "Priority scheduling",
    ],
    cta: "Talk to us",
  },
];
