export type PortfolioCategory = "Web" | "Mobile" | "SaaS" | "UI/UX" | "E-Commerce" | "AI";

export type PortfolioResult = { label: string; value: string };

export type PortfolioTestimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export type Project = {
  slug: string;
  name: string;
  category: PortfolioCategory;
  client: string;
  industry: string;
  industrySlug: string;
  year: string;
  shortDescription: string;
  challenge: string;
  approach: string;
  solution: string;
  designProcess: string;
  techStack: string[];
  features: string[];
  results: PortfolioResult[];
  testimonial: PortfolioTestimonial;
  mockupAccent: "violet" | "indigo" | "sky";
  mockupType: "dashboard" | "mobile" | "landing";
  featured: boolean;
  related: string[];
};

export const projects: Project[] = [
  {
    slug: "fintech-dashboard",
    name: "Fintech Dashboard",
    category: "Web",
    client: "Confidential Financial Services Client",
    industry: "FinTech",
    industrySlug: "fintech",
    year: "2025",
    shortDescription:
      "A real-time financial operations dashboard giving finance teams visibility into transactions, risk and cash flow.",
    challenge:
      "Our client's finance team relied on spreadsheets and disconnected tools to track transactions, reconciliation and risk exposure — slowing decisions and introducing errors as transaction volume grew.",
    approach:
      "We ran structured discovery workshops with the finance and engineering teams to map every workflow, then designed a unified data model before writing a single line of interface code.",
    solution:
      "We built a real-time dashboard consolidating transaction monitoring, reconciliation and risk reporting into a single platform, with role-based views for finance, risk and executive stakeholders.",
    designProcess:
      "Starting from low-fidelity wireframes validated with actual finance users, we iterated toward a dense but readable data-first interface, backed by a reusable component and charting system.",
    techStack: ["react", "nextdotjs", "typescript", "nodedotjs", "postgresql", "docker"],
    features: [
      "Real-time transaction monitoring",
      "Automated reconciliation engine",
      "Configurable risk alerts",
      "Role-based dashboards",
      "Exportable financial reporting",
      "Audit-ready activity logs",
    ],
    results: [
      { label: "Faster reconciliation", value: "68%" },
      { label: "Manual reporting hours saved / month", value: "120+" },
      { label: "Reduction in reporting errors", value: "40%" },
    ],
    testimonial: {
      quote:
        "Danza rebuilt how our finance team works. What used to take days now happens in real time, and the platform scales with every new market we enter.",
      name: "Client Finance Director",
      role: "VP of Finance",
      company: "Financial Services Client",
    },
    mockupAccent: "violet",
    mockupType: "dashboard",
    featured: true,
    related: ["healthcare-platform", "learning-management-system"],
  },
  {
    slug: "healthcare-platform",
    name: "Healthcare Platform",
    category: "Web",
    client: "Confidential Healthcare Provider",
    industry: "Healthcare",
    industrySlug: "healthcare",
    year: "2024",
    shortDescription:
      "A patient management platform streamlining scheduling, records and provider communication across multiple clinics.",
    challenge:
      "A growing multi-clinic provider needed to replace legacy, disconnected scheduling and records systems without disrupting active patient care.",
    approach:
      "We prioritized a phased rollout, starting with scheduling and progressively migrating records and communication tools clinic by clinic to minimize operational risk.",
    solution:
      "We delivered a unified patient management platform with secure records access, integrated scheduling and streamlined provider-to-patient communication, built to meet healthcare data compliance requirements.",
    designProcess:
      "Working closely with clinical staff, we designed workflows around real appointment and intake patterns, testing prototypes directly in clinic environments before full rollout.",
    techStack: ["react", "nextdotjs", "nodedotjs", "postgresql", "docker"],
    features: [
      "Multi-clinic appointment scheduling",
      "Secure patient records access",
      "Provider-patient messaging",
      "Automated appointment reminders",
      "Staff role permissions",
      "Compliance-ready audit trails",
    ],
    results: [
      { label: "No-show rate reduction", value: "32%" },
      { label: "Clinics onboarded", value: "14" },
      { label: "Patient satisfaction increase", value: "45%" },
    ],
    testimonial: {
      quote:
        "The platform transformed daily operations across every clinic. Our staff spends less time on admin and more time with patients.",
      name: "Client Operations Lead",
      role: "Director of Operations",
      company: "Healthcare Provider",
    },
    mockupAccent: "sky",
    mockupType: "dashboard",
    featured: true,
    related: ["fintech-dashboard", "real-estate-platform"],
  },
  {
    slug: "ecommerce-platform",
    name: "E-Commerce Platform",
    category: "E-Commerce",
    client: "Confidential Retail Brand",
    industry: "E-Commerce",
    industrySlug: "ecommerce",
    year: "2025",
    shortDescription:
      "A high-conversion storefront and headless commerce backend built to handle seasonal traffic spikes at scale.",
    challenge:
      "The client's existing storefront couldn't handle seasonal traffic surges and offered limited flexibility for merchandising and promotions.",
    approach:
      "We adopted a headless commerce architecture, decoupling storefront and backend so both could scale and evolve independently.",
    solution:
      "We built a fast, SEO-optimized storefront with flexible merchandising tools, integrated payments and a checkout flow optimized for conversion, backed by infrastructure that scales automatically under load.",
    designProcess:
      "We benchmarked conversion patterns across the category, then designed and A/B tested key flows — product discovery, cart and checkout — before finalizing the production interface.",
    techStack: ["nextdotjs", "typescript", "stripe", "nodedotjs", "postgresql", "vercel"],
    features: [
      "Headless commerce architecture",
      "Dynamic merchandising & promotions",
      "Optimized one-page checkout",
      "Stripe payment integration",
      "Inventory & order management",
      "Auto-scaling infrastructure",
    ],
    results: [
      { label: "Conversion rate increase", value: "37%" },
      { label: "Page load time improvement", value: "58%" },
      { label: "Peak traffic handled without downtime", value: "10x" },
    ],
    testimonial: {
      quote:
        "We went through our biggest sale ever without a single outage, and conversion is up dramatically since launch.",
      name: "Client E-Commerce Manager",
      role: "Head of E-Commerce",
      company: "Retail Brand",
    },
    mockupAccent: "violet",
    mockupType: "landing",
    featured: true,
    related: ["travel-booking-platform", "learning-management-system"],
  },
  {
    slug: "travel-booking-platform",
    name: "Travel Booking Platform",
    category: "Mobile",
    client: "Confidential Travel Company",
    industry: "Travel",
    industrySlug: "travel",
    year: "2024",
    shortDescription:
      "A mobile-first booking experience unifying flights, stays and itinerary management in a single app.",
    challenge:
      "The client needed a mobile booking experience that could unify multiple travel inventory sources without overwhelming the user with complexity.",
    approach:
      "We designed a progressive booking flow that surfaces the right information at the right step, backed by a mobile-first architecture built for offline resilience.",
    solution:
      "We delivered a cross-platform mobile app covering search, booking, payments and itinerary management, with real-time updates across flights and accommodation.",
    designProcess:
      "Extensive prototyping and usability testing shaped a booking flow that reduced steps to purchase while keeping users informed at every stage.",
    techStack: ["react", "expo", "typescript", "nodedotjs", "postgresql"],
    features: [
      "Unified flight & stay search",
      "Real-time itinerary updates",
      "In-app secure payments",
      "Offline itinerary access",
      "Push notifications for changes",
      "Multi-currency support",
    ],
    results: [
      { label: "App store rating", value: "4.8 / 5" },
      { label: "Booking completion rate increase", value: "29%" },
      { label: "Monthly active users", value: "120K+" },
    ],
    testimonial: {
      quote:
        "Danza delivered a mobile experience our users genuinely love. Retention and bookings both improved significantly post-launch.",
      name: "Client Product Lead",
      role: "Head of Product",
      company: "Travel Company",
    },
    mockupAccent: "sky",
    mockupType: "mobile",
    featured: true,
    related: ["ecommerce-platform", "real-estate-platform"],
  },
  {
    slug: "learning-management-system",
    name: "Learning Management System",
    category: "SaaS",
    client: "Confidential EdTech Company",
    industry: "Education",
    industrySlug: "education",
    year: "2025",
    shortDescription:
      "A multi-tenant SaaS platform for course delivery, progress tracking and certification at scale.",
    challenge:
      "The client needed a scalable, white-labelable LMS to support multiple institutional customers, each with distinct branding and cohort structures.",
    approach:
      "We designed a multi-tenant architecture from day one, isolating customer data while enabling shared infrastructure and rapid feature delivery.",
    solution:
      "We built a full-featured SaaS LMS with course authoring, cohort management, progress tracking and certification, deployable under each customer's own branding.",
    designProcess:
      "We designed a flexible component system that adapts to each tenant's branding while keeping the underlying experience consistent and easy to maintain.",
    techStack: ["nextdotjs", "nodedotjs", "postgresql", "stripe", "docker"],
    features: [
      "Multi-tenant white-label architecture",
      "Course authoring tools",
      "Cohort & progress tracking",
      "Certificate generation",
      "Subscription billing",
      "Admin analytics dashboard",
    ],
    results: [
      { label: "Institutional customers onboarded", value: "22" },
      { label: "Course completion rate increase", value: "41%" },
      { label: "Time to onboard new tenant", value: "<48hrs" },
    ],
    testimonial: {
      quote:
        "The platform scales effortlessly as we add new institutional partners — something our previous system could never do.",
      name: "Client CEO",
      role: "Chief Executive Officer",
      company: "EdTech Company",
    },
    mockupAccent: "indigo",
    mockupType: "dashboard",
    featured: true,
    related: ["fintech-dashboard", "ecommerce-platform"],
  },
  {
    slug: "real-estate-platform",
    name: "Real Estate Platform",
    category: "UI/UX",
    client: "Confidential Real Estate Group",
    industry: "Real Estate",
    industrySlug: "real-estate",
    year: "2024",
    shortDescription:
      "A property discovery and listing platform redesigned from the ground up around buyer decision-making.",
    challenge:
      "The client's existing listing site had high traffic but poor engagement — buyers struggled to find relevant properties and dropped off before contacting an agent.",
    approach:
      "We ran user research to understand how buyers actually evaluate properties, then rebuilt the discovery experience around those decision patterns rather than a generic listing grid.",
    solution:
      "We redesigned and rebuilt the platform with intelligent filtering, rich property storytelling and a streamlined path from discovery to agent contact.",
    designProcess:
      "A full design-system rebuild, from research and wireframes through high-fidelity UI, validated with usability testing against real buyer tasks at every stage.",
    techStack: ["figma", "nextdotjs", "typescript", "tailwindcss"],
    features: [
      "Intelligent property filtering",
      "Rich media property pages",
      "Saved search & alerts",
      "Agent contact workflows",
      "Map-based discovery",
      "Fully responsive design system",
    ],
    results: [
      { label: "Time on site increase", value: "52%" },
      { label: "Agent inquiry rate increase", value: "34%" },
      { label: "Bounce rate reduction", value: "28%" },
    ],
    testimonial: {
      quote:
        "Our new site finally matches the quality of the properties we list. Buyer engagement has never been higher.",
      name: "Client Marketing Director",
      role: "Director of Marketing",
      company: "Real Estate Group",
    },
    mockupAccent: "violet",
    mockupType: "landing",
    featured: false,
    related: ["healthcare-platform", "travel-booking-platform"],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const portfolioCategories: PortfolioCategory[] = [
  "Web",
  "Mobile",
  "SaaS",
  "UI/UX",
  "E-Commerce",
  "AI",
];
