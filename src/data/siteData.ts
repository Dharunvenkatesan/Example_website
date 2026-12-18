export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  capabilities: string[];
  image: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "Commercial" | "Infrastructure" | "Industrial" | "Civil Engineering";
  location: string;
  year: string;
  client: string;
  status: string;
  summary: string;
  scope: string[];
  highlights: string[];
  coverImage: string;
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export interface StatItem {
  value: string;
  label: string;
  note: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export const companyInfo = {
  name: "Trinity Engineering and Construction Pte Ltd",
  shortName: "Trinity Engineering & Construction",
  tagline: "Precision Engineering. Enduring Infrastructure.",
  description:
    "An engineering and construction enterprise delivering structural, civil, and commercial building solutions with disciplined execution and uncompromising safety standards.",
  registrationNumber: "202025400E",
  establishedYear: "2020",
  address: "21 Woodlands Close, #02-24 Primz Bizhub, Singapore 737854",
  phoneDisplay: "+65 8179 6762",
  phoneHref: "tel:+6581796762",
  whatsappNumber: "6581796762",
  email: "project@trinitypteltd.com",
  officeHours: "Monday – Friday: 8:30 AM – 6:00 PM",
  /**
   * Optional form endpoint for future backend / email service integration (e.g. Formspree, Resend API route).
   * Leave empty to use built-in client validation + mailto/confirmation flow.
   */
  contactFormEndpoint: "",
  logoPath: "/images/trinity-logo.png",
  logoWhitePath: "/images/trinity-logo-white.png",
};

export const navigationLinks = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About Us", href: "/#about", sectionId: "about" },
  { label: "Expertise", href: "/#expertise", sectionId: "expertise" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Careers", href: "/#careers", sectionId: "careers" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const footerLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Trinity", href: "/about" },
  { label: "Our Expertise", href: "/expertise" },
  { label: "Projects", href: "/projects" },
  { label: "Health & Safety", href: "/safety" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export interface HeroSlide {
  src: string;
  alt: string;
  category: string;
}

export const heroContent = {
  eyebrow: "TRINITY ENGINEERING AND CONSTRUCTION PTE LTD",
  headline: "Engineering certainty for complex built environments.",
  subheadline:
    "Delivering disciplined civil engineering, structural construction, and turnkey commercial developments across Singapore and the region.",
  primaryCta: { label: "Explore Our Projects", href: "/#projects" },
  secondaryCta: { label: "Partner With Us", href: "/#contact" },
  slideshowIntervalMs: 4500, // Time each image stays visible (4500ms = 4.5 seconds)
  slideshowTransitionSec: 1.0, // Crossfade transition duration in seconds
  backgroundImages: [
    {
      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85",
      alt: "Modern commercial skyscrapers with glass and steel architecture",
      category: "Modern Commercial Skyscrapers",
    },
    {
      src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=85",
      alt: "Large-scale construction site with structural tower cranes",
      category: "Large-Scale Construction Sites",
    },
    {
      src: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=2000&q=85",
      alt: "Civil engineering bridge and highway infrastructure project",
      category: "Civil Engineering & Infrastructure",
    },
    {
      src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2000&q=85",
      alt: "Contemporary architectural commercial building facade",
      category: "Modern Architectural Buildings",
    },
    {
      src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=85",
      alt: "Professional engineering and construction team reviewing plans on site",
      category: "Engineering & Construction Teams",
    },
  ] satisfies HeroSlide[],
};

export const companyStats: StatItem[] = [
  {
    value: "[XX+]",
    label: "Years of Industry Experience",
    note: "Editable company milestone placeholder",
  },
  {
    value: "[XXX+]",
    label: "Delivered Engineering Works",
    note: "Editable project count placeholder",
  },
  {
    value: "[0.00]",
    label: "Safety Incident Target",
    note: "Editable WSH / safety metric placeholder",
  },
  {
    value: "[Grade / Tier]",
    label: "Regulatory Classification",
    note: "Editable BCA / accreditation placeholder",
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: "civil-infrastructure",
    number: "01",
    title: "Civil & Infrastructure Engineering",
    shortDescription:
      "Site preparation, foundations, earthworks, drainage systems, and structural civil works engineered for long-term resilience.",
    fullDescription:
      "Our civil engineering division executes complex groundworks, deep foundations, retaining structures, and utility infrastructure with rigorous geotechnical oversight and schedule discipline.",
    capabilities: [
      "Earthworks, excavation & shoring systems",
      "Deep foundations & piling coordination",
      "Roadworks, drainage & external infrastructure",
      "Reinforced concrete substructures",
    ],
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "commercial-building",
    number: "02",
    title: "Commercial & Institutional Construction",
    shortDescription:
      "End-to-end main contracting and structural delivery for corporate offices, mixed-use developments, and institutional facilities.",
    fullDescription:
      "We manage full-lifecycle building construction from structural frame erection through architectural finishes, coordinating specialist trades to meet exacting architectural specifications.",
    capabilities: [
      "Main contracting & design-build delivery",
      "Structural steel & reinforced concrete frames",
      "Curtain wall, facade & envelope integration",
      "High-specification interior fit-out",
    ],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "industrial-facilities",
    number: "03",
    title: "Industrial & Logistics Facilities",
    shortDescription:
      "High-load industrial plants, warehousing, clean-tech facilities, and heavy-duty structural slabs built for operational efficiency.",
    fullDescription:
      "Trinity delivers purpose-built industrial and logistics assets engineered for heavy floor loadings, wide-span clearances, and seamless MEP integration.",
    capabilities: [
      "Long-span structural steelwork",
      "Super-flat & heavy-duty industrial flooring",
      "MEP & process utility coordination",
      "Additions & Alterations (A&A) for live plants",
    ],
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "project-management",
    number: "04",
    title: "Project Management & Value Engineering",
    shortDescription:
      "Integrated planning, cost governance, quality assurance, and technical value engineering from pre-construction to handover.",
    fullDescription:
      "Our project leadership teams apply structured risk management, BIM coordination, and transparent reporting to protect client budgets and critical-path timelines.",
    capabilities: [
      "Pre-construction constructability reviews",
      "BIM & clash-detection coordination",
      "Cost control & procurement governance",
      "Testing, commissioning & defects liability",
    ],
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80",
  },
];

export const whyChooseTrinity = [
  {
    title: "Disciplined Technical Execution",
    description:
      "Every project is governed by structured engineering reviews, method statements, and stringent quality checkpoints before work commences on site.",
  },
  {
    title: "Uncompromising Safety Culture",
    description:
      "Workplace safety and health are embedded into daily site operations through proactive hazard identification, certified supervision, and continuous training.",
  },
  {
    title: "Transparent Schedule & Cost Control",
    description:
      "Clients receive clear milestone tracking, proactive risk mitigation, and accountable commercial reporting from tender through final handover.",
  },
  {
    title: "Single-Point Accountability",
    description:
      "Integrated coordination across civil, structural, architectural, and MEP disciplines eliminates interface gaps and streamlines delivery.",
  },
];

export const engineeringCapabilities = [
  {
    category: "Structural & Civil",
    items: [
      "Reinforced Concrete & Post-Tensioned Structures",
      "Structural Steel Fabrication & Erection",
      "Deep Excavation & Retaining Wall Systems",
      "Underground Utilities & Culvert Works",
    ],
  },
  {
    category: "Building & Facade",
    items: [
      "Unitized & Stick Curtain Wall Systems",
      "Architectural Concrete & Precast Assembly",
      "Acoustic, Thermal & Fire-Rated Envelopes",
      "Commercial Lobby & Corporate Fit-Outs",
    ],
  },
  {
    category: "Digital & Quality Governance",
    items: [
      "3D BIM & Digital Clash Coordination",
      "QA/QC Inspection & Test Plans (ITP)",
      "Environmental & Noise Monitoring Compliance",
      "Structured Handover & As-Built Documentation",
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    slug: "representative-commercial-headquarters",
    title: "[Commercial Headquarters Development — Placeholder]",
    category: "Commercial",
    location: "[District / Location, Singapore]",
    year: "[Year]",
    client: "[Client Name Placeholder]",
    status: "Representative Portfolio Slot",
    summary:
      "Multi-storey commercial office building featuring a unitized glass facade, post-tensioned floor plates, and integrated MEP systems. Replace this entry with a verified Trinity project.",
    scope: [
      "Main Contracting & Structural Works",
      "Curtain Wall & Architectural Envelope",
      "Basement Substructure & Piling Coordination",
    ],
    highlights: [
      "Replace with verified gross floor area (GFA)",
      "Replace with verified structural or sustainability milestone",
      "Replace with verified completion timeline",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1400&q=80",
        alt: "Commercial tower exterior facade",
        caption: "Exterior architectural elevation (stock placeholder)",
      },
      {
        src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
        alt: "Corporate interior atrium",
        caption: "Commercial interior finish (stock placeholder)",
      },
    ],
  },
  {
    slug: "representative-industrial-logistics-hub",
    title: "[Industrial & Logistics Facility — Placeholder]",
    category: "Industrial",
    location: "[Industrial Estate, Singapore]",
    year: "[Year]",
    client: "[Client Name Placeholder]",
    status: "Representative Portfolio Slot",
    summary:
      "High-clearance logistics and engineering facility designed for heavy floor loadings, automated warehousing bays, and efficient loading dock circulation.",
    scope: [
      "Design & Build Industrial Construction",
      "Long-Span Structural Steel Framing",
      "Heavy-Duty Post-Tensioned Ground Slab",
    ],
    highlights: [
      "Replace with verified floor loading specification",
      "Replace with verified site area",
      "Replace with verified safety record on site",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
        alt: "Industrial logistics facility",
        caption: "Industrial logistics structure (stock placeholder)",
      },
      {
        src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1400&q=80",
        alt: "Structural steel and engineering bay",
        caption: "Structural engineering bay (stock placeholder)",
      },
    ],
  },
  {
    slug: "representative-civil-infrastructure-corridor",
    title: "[Civil Infrastructure & Drainage Works — Placeholder]",
    category: "Infrastructure",
    location: "[Sector / Corridor, Singapore]",
    year: "[Year]",
    client: "[Agency / Client Placeholder]",
    status: "Representative Portfolio Slot",
    summary:
      "Urban civil infrastructure package encompassing reinforced concrete box culverts, road widening, utility diversion, and slope stabilization.",
    scope: [
      "Earthworks & Deep Shoring",
      "Reinforced Concrete Drainage & Culverts",
      "Road Pavement & Street Lighting Works",
    ],
    highlights: [
      "Replace with verified corridor length or capacity",
      "Replace with verified traffic management milestone",
      "Replace with verified zero-incident man-hours",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=80",
        alt: "Civil infrastructure bridge and roadway",
        caption: "Civil infrastructure works (stock placeholder)",
      },
      {
        src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80",
        alt: "Construction site structural formwork",
        caption: "Active site execution (stock placeholder)",
      },
    ],
  },
  {
    slug: "representative-structural-substructure-works",
    title: "[Deep Foundation & Substructure Package — Placeholder]",
    category: "Civil Engineering",
    location: "[District / Location, Singapore]",
    year: "[Year]",
    client: "[Client Name Placeholder]",
    status: "Representative Portfolio Slot",
    summary:
      "Precision substructure engineering package involving contiguous bored piling, temporary strutting, and watertight basement slab construction.",
    scope: [
      "Geotechnical Instrumentation & Monitoring",
      "Temporary Steel Strutting & Excavation",
      "Waterproofed Basement Slab & Core Walls",
    ],
    highlights: [
      "Replace with verified excavation depth",
      "Replace with verified concrete volume",
      "Replace with verified engineering commendation",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=1400&q=80",
        alt: "Structural concrete construction",
        caption: "Structural concrete works (stock placeholder)",
      },
      {
        src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80",
        alt: "Engineering site inspection",
        caption: "Engineering supervision (stock placeholder)",
      },
    ],
  },
];

/**
 * Client testimonials are intentionally empty until real, verified client quotes are provided.
 * When populated, the Testimonials section on the homepage will automatically render.
 */
export const testimonialsData: TestimonialItem[] = [];

export const safetyPillars = [
  {
    title: "Risk Assessment & Method Statements",
    description:
      "Every high-risk activity undergoes formal Risk Assessment (RA) and Safe Work Procedure (SWP) review prior to mobilization.",
  },
  {
    title: "Certified Supervision & Permit-to-Work",
    description:
      "Strict Permit-to-Work (PTW) governance for lifting, confined spaces, excavation, and hot works under qualified WSH personnel.",
  },
  {
    title: "Continuous Workforce Training",
    description:
      "Daily toolbox briefings, trade-specific safety inductions, and emergency response drills across every active site.",
  },
  {
    title: "Environmental & Occupational Health",
    description:
      "Proactive dust, noise, vibration, and vector control measures to safeguard workers and surrounding communities.",
  },
];

export const careerOpenings = [
  {
    title: "Project Manager (Civil & Structural)",
    department: "Project Delivery",
    location: "Singapore",
    type: "Full-Time",
    summary:
      "Lead end-to-end site execution, subcontractor coordination, programme governance, and client reporting for commercial and civil projects.",
  },
  {
    title: "Senior Site Engineer",
    department: "Engineering",
    location: "Singapore",
    type: "Full-Time",
    summary:
      "Oversee technical drawings, QA/QC inspections, method statements, and structural/civil engineering compliance on site.",
  },
  {
    title: "Workplace Safety & Health (WSH) Officer",
    department: "Health & Safety",
    location: "Singapore",
    type: "Full-Time",
    summary:
      "Implement WSH management systems, conduct site audits, lead toolbox briefings, and ensure full regulatory compliance.",
  },
  {
    title: "Quantity Surveyor",
    department: "Commercial & Contracts",
    location: "Singapore",
    type: "Full-Time",
    summary:
      "Manage tendering, cost estimation, variation orders, progress claims, and subcontractor final accounts.",
  },
];
