export type Industry = {
  slug: string;
  name: string;
  icon: string;
  shortDescription: string;
  description: string;
  image: string;
  challenges: string[];
  solutions: string[];
  relatedServiceSlugs: string[];
  relatedProjectSlugs: string[];
};

export const industries: Industry[] = [
  {
    slug: "fintech",
    name: "FinTech",
    icon: "Landmark",
    shortDescription: "Secure, compliant platforms for financial products and services.",
    description:
      "We build financial platforms that handle sensitive data and complex regulatory requirements without sacrificing speed or user experience — from consumer finance apps to internal risk and reconciliation tools.",
    image: "1519389950473-47ba0277781c",
    challenges: [
      "Complex regulatory and compliance requirements",
      "Real-time data accuracy at scale",
      "Legacy system integration",
      "Security and fraud prevention",
    ],
    solutions: [
      "Compliance-ready architecture",
      "Real-time transaction processing",
      "Secure API integrations",
      "Fraud detection & risk tooling",
    ],
    relatedServiceSlugs: ["web-development", "custom-software", "ai-automation"],
    relatedProjectSlugs: ["fintech-dashboard"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "HeartPulse",
    shortDescription: "Patient-centered platforms built for compliance and reliability.",
    description:
      "We design healthcare software that clinical teams can rely on — patient management, records systems and communication tools built around real clinical workflows and data compliance standards.",
    image: "1552664730-d307ca884978",
    challenges: [
      "Strict data privacy requirements",
      "Fragmented legacy systems",
      "Clinical workflow complexity",
      "Multi-stakeholder coordination",
    ],
    solutions: [
      "Secure, compliant data architecture",
      "Unified patient management systems",
      "Workflow-driven interface design",
      "Provider & patient communication tools",
    ],
    relatedServiceSlugs: ["web-development", "mobile-development", "custom-software"],
    relatedProjectSlugs: ["healthcare-platform"],
  },
  {
    slug: "ecommerce",
    name: "E-Commerce",
    icon: "ShoppingCart",
    shortDescription: "High-conversion storefronts built to scale through peak demand.",
    description:
      "We build commerce platforms that convert — fast storefronts, flexible merchandising and checkout experiences engineered to hold up under real traffic, not just demo conditions.",
    image: "1497366216548-37526070297c",
    challenges: [
      "Seasonal traffic volatility",
      "Conversion rate optimization",
      "Inventory & catalog complexity",
      "Payment & fulfillment integration",
    ],
    solutions: [
      "Headless commerce architecture",
      "Conversion-optimized checkout flows",
      "Scalable, auto-elastic infrastructure",
      "Integrated payments & fulfillment",
    ],
    relatedServiceSlugs: ["web-development", "saas-development", "ui-ux-design"],
    relatedProjectSlugs: ["ecommerce-platform"],
  },
  {
    slug: "education",
    name: "Education",
    icon: "GraduationCap",
    shortDescription: "Learning platforms that scale across institutions and cohorts.",
    description:
      "From LMS platforms to student-facing tools, we build education technology that supports real learning outcomes and scales cleanly across institutions and cohorts.",
    image: "1517245386807-bb43f82c33c4",
    challenges: [
      "Multi-tenant institutional needs",
      "Engagement & completion rates",
      "Content authoring complexity",
      "Certification & compliance tracking",
    ],
    solutions: [
      "Multi-tenant SaaS architecture",
      "Progress & engagement analytics",
      "Flexible course authoring tools",
      "Automated certification workflows",
    ],
    relatedServiceSlugs: ["saas-development", "web-development", "ui-ux-design"],
    relatedProjectSlugs: ["learning-management-system"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    shortDescription: "Property platforms designed around how buyers actually decide.",
    description:
      "We build property discovery and listing platforms that turn traffic into inquiries — combining rich media, intelligent search and streamlined agent contact flows.",
    image: "1556761175-5973dc0f32e7",
    challenges: [
      "Low engagement from generic listing grids",
      "Complex search and filtering needs",
      "Fragmented agent-buyer communication",
      "Media-heavy performance demands",
    ],
    solutions: [
      "Decision-driven discovery design",
      "Intelligent filtering & map search",
      "Streamlined agent contact flows",
      "Performance-optimized media delivery",
    ],
    relatedServiceSlugs: ["ui-ux-design", "web-development"],
    relatedProjectSlugs: ["real-estate-platform"],
  },
  {
    slug: "travel",
    name: "Travel",
    icon: "Plane",
    shortDescription: "Mobile-first booking experiences across flights, stays and itineraries.",
    description:
      "We build travel platforms that simplify complex booking journeys into fast, mobile-first experiences — unifying inventory, payments and itinerary management.",
    image: "1552581234-26160f608093",
    challenges: [
      "Multiple inventory sources to unify",
      "Complex, multi-step booking flows",
      "Real-time availability accuracy",
      "Cross-device, offline-friendly access",
    ],
    solutions: [
      "Unified booking architecture",
      "Progressive, simplified booking flows",
      "Real-time inventory synchronization",
      "Offline-resilient mobile experiences",
    ],
    relatedServiceSlugs: ["mobile-development", "web-development"],
    relatedProjectSlugs: ["travel-booking-platform"],
  },
  {
    slug: "logistics",
    name: "Logistics",
    icon: "Truck",
    shortDescription: "Operational platforms for tracking, routing and fleet management.",
    description:
      "We build logistics software that brings visibility and automation to complex operations — tracking, routing and fleet management systems built for real-world reliability.",
    image: "1600880292089-90a7e086ee0c",
    challenges: [
      "Real-time tracking at scale",
      "Complex routing and scheduling logic",
      "Multi-system data integration",
      "Operational reliability requirements",
    ],
    solutions: [
      "Real-time tracking infrastructure",
      "Automated routing & scheduling tools",
      "Integrated operational dashboards",
      "Resilient, monitored cloud architecture",
    ],
    relatedServiceSlugs: ["custom-software", "cloud-devops", "ai-automation"],
    relatedProjectSlugs: ["fintech-dashboard"],
  },
  {
    slug: "saas",
    name: "SaaS",
    icon: "Layers3",
    shortDescription: "End-to-end product engineering for scaling SaaS businesses.",
    description:
      "We partner with SaaS teams from MVP to scale — building multi-tenant architecture, billing systems and growth-ready infrastructure that supports long-term product evolution.",
    image: "1573164713988-8665fc963095",
    challenges: [
      "Multi-tenant architecture decisions",
      "Billing & subscription complexity",
      "Scaling infrastructure with growth",
      "Balancing speed with technical debt",
    ],
    solutions: [
      "Multi-tenant, billing-ready architecture",
      "Growth-ready infrastructure design",
      "Iterative, roadmap-driven delivery",
      "Long-term technical partnership",
    ],
    relatedServiceSlugs: ["saas-development", "cloud-devops", "dedicated-teams"],
    relatedProjectSlugs: ["learning-management-system"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    icon: "Briefcase",
    shortDescription: "Custom platforms for firms that run on process and precision.",
    description:
      "We build internal and client-facing platforms for professional services firms — case management, client portals and workflow automation tailored to how these businesses actually operate.",
    image: "1542744173-8e7e53415bb0",
    challenges: [
      "Manual, process-heavy workflows",
      "Client communication & transparency",
      "Fragmented internal tooling",
      "Data security & confidentiality",
    ],
    solutions: [
      "Workflow automation platforms",
      "Secure client portals",
      "Unified internal tooling",
      "Enterprise-grade data security",
    ],
    relatedServiceSlugs: ["custom-software", "dedicated-teams"],
    relatedProjectSlugs: ["fintech-dashboard"],
  },
];

export function getIndustryBySlug(slug: string) {
  return industries.find((i) => i.slug === slug);
}
