export type Service = {
  slug: string;
  number: string;
  icon: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
  process: { title: string; description: string }[];
  technologies: string[];
  relatedIndustries: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    number: "01",
    icon: "Code2",
    title: "Web Development",
    shortDescription:
      "High-performance websites and web applications built for modern businesses.",
    description:
      "We design and engineer fast, scalable web platforms — from marketing sites to complex web applications — using modern frameworks and clean architecture that's built to grow with your business.",
    features: [
      "Custom web application development",
      "Marketing & corporate websites",
      "Progressive web apps (PWA)",
      "API design & integration",
      "Performance & Core Web Vitals optimization",
      "Headless CMS implementation",
    ],
    process: [
      { title: "Discovery", description: "We map your goals, users and technical requirements." },
      { title: "Architecture", description: "We design a scalable, maintainable technical foundation." },
      { title: "Build", description: "Iterative development with regular demos and feedback loops." },
      { title: "Launch & Support", description: "Deployment, monitoring and ongoing improvements." },
    ],
    technologies: ["react", "nextdotjs", "typescript", "tailwindcss", "nodedotjs", "graphql"],
    relatedIndustries: ["saas", "ecommerce", "professional-services"],
  },
  {
    slug: "mobile-development",
    number: "02",
    icon: "Smartphone",
    title: "Mobile Development",
    shortDescription: "Scalable iOS and Android applications.",
    description:
      "From consumer apps to internal tools, we build native-quality mobile experiences using cross-platform frameworks that ship faster without compromising on performance or polish.",
    features: [
      "iOS & Android app development",
      "Cross-platform apps with React Native",
      "Offline-first architecture",
      "Push notifications & real-time features",
      "App Store & Play Store deployment",
      "Ongoing maintenance & updates",
    ],
    process: [
      { title: "Product Strategy", description: "We define scope, platform and technical approach." },
      { title: "UI/UX Design", description: "Interfaces designed for mobile-first interaction patterns." },
      { title: "Development", description: "Cross-platform builds tested across real devices." },
      { title: "Release", description: "Store submission, QA and post-launch monitoring." },
    ],
    technologies: ["react", "expo", "typescript", "nodedotjs", "postgresql"],
    relatedIndustries: ["travel", "healthcare", "logistics"],
  },
  {
    slug: "custom-software",
    number: "03",
    icon: "Layers",
    title: "Custom Software",
    shortDescription: "Business platforms and custom enterprise software.",
    description:
      "We build bespoke software that fits how your business actually operates — internal tools, automation platforms and enterprise systems engineered for reliability at scale.",
    features: [
      "Internal tools & admin platforms",
      "Enterprise workflow systems",
      "Legacy system modernization",
      "Third-party integrations",
      "Role-based access & permissions",
      "Data migration & consolidation",
    ],
    process: [
      { title: "Requirements Mapping", description: "We understand your operational workflows in depth." },
      { title: "System Design", description: "Architecture built for reliability and future extension." },
      { title: "Development", description: "Modular delivery aligned to business priorities." },
      { title: "Rollout", description: "Training, migration and change management support." },
    ],
    technologies: ["nodedotjs", "laravel", "python", "postgresql", "docker"],
    relatedIndustries: ["logistics", "professional-services", "fintech"],
  },
  {
    slug: "ui-ux-design",
    number: "04",
    icon: "Palette",
    title: "UI/UX Product Design",
    shortDescription: "Research-driven interfaces and digital experiences.",
    description:
      "Our design process combines user research, product thinking and visual craft to create interfaces people enjoy using — and that move your key business metrics.",
    features: [
      "User research & discovery",
      "Information architecture",
      "Wireframing & prototyping",
      "Design systems",
      "Interaction & motion design",
      "Usability testing",
    ],
    process: [
      { title: "Research", description: "Understanding users, competitors and business goals." },
      { title: "Wireframes", description: "Structuring flows before visual design begins." },
      { title: "Visual Design", description: "High-fidelity screens and a reusable design system." },
      { title: "Handoff", description: "Developer-ready specs, assets and documentation." },
    ],
    technologies: ["figma", "react", "tailwindcss"],
    relatedIndustries: ["saas", "ecommerce", "education"],
  },
  {
    slug: "ai-automation",
    number: "05",
    icon: "Brain",
    title: "AI & Automation",
    shortDescription: "AI-powered workflows, automation and intelligent applications.",
    description:
      "We integrate practical AI into products and operations — from intelligent automation to LLM-powered features — focused on measurable outcomes, not novelty.",
    features: [
      "LLM-powered product features",
      "Workflow & process automation",
      "Data pipelines & model integration",
      "Internal AI tooling",
      "Retrieval-augmented systems",
      "AI feature evaluation & monitoring",
    ],
    process: [
      { title: "Opportunity Mapping", description: "Identifying where AI creates real business value." },
      { title: "Prototyping", description: "Fast, testable proofs of concept." },
      { title: "Integration", description: "Production-grade implementation into your product." },
      { title: "Monitoring", description: "Evaluation, guardrails and continuous improvement." },
    ],
    technologies: ["python", "nodedotjs", "postgresql", "docker"],
    relatedIndustries: ["saas", "fintech", "professional-services"],
  },
  {
    slug: "cloud-devops",
    number: "06",
    icon: "Cloud",
    title: "Cloud & DevOps",
    shortDescription: "Cloud infrastructure, deployment and scalable architecture.",
    description:
      "We design cloud infrastructure and delivery pipelines that keep your product fast, secure and reliable as usage grows — without unnecessary complexity.",
    features: [
      "Cloud infrastructure architecture",
      "CI/CD pipeline design",
      "Containerization & orchestration",
      "Monitoring & observability",
      "Security hardening",
      "Cost optimization",
    ],
    process: [
      { title: "Assessment", description: "Auditing current infrastructure and bottlenecks." },
      { title: "Architecture", description: "Designing for scale, security and resilience." },
      { title: "Implementation", description: "Infrastructure as code and automated pipelines." },
      { title: "Operations", description: "Monitoring, alerting and ongoing optimization." },
    ],
    technologies: ["docker", "kubernetes", "googlecloud", "git"],
    relatedIndustries: ["saas", "fintech", "logistics"],
  },
  {
    slug: "saas-development",
    number: "07",
    icon: "Rocket",
    title: "SaaS Development",
    shortDescription: "End-to-end SaaS products from concept to scale.",
    description:
      "We help founders and product teams take SaaS products from zero to launch and beyond — architecture, billing, multi-tenancy and everything in between.",
    features: [
      "Multi-tenant architecture",
      "Subscription & billing integration",
      "Onboarding & activation flows",
      "Admin & analytics dashboards",
      "Scalable data models",
      "Growth-ready infrastructure",
    ],
    process: [
      { title: "Product Definition", description: "Scoping MVP and long-term product roadmap." },
      { title: "Architecture", description: "Multi-tenant, billing-ready technical foundation." },
      { title: "Build", description: "Rapid, iterative development toward launch." },
      { title: "Scale", description: "Post-launch iteration based on real usage data." },
    ],
    technologies: ["nextdotjs", "nodedotjs", "postgresql", "stripe", "docker"],
    relatedIndustries: ["saas", "fintech", "education"],
  },
  {
    slug: "dedicated-teams",
    number: "08",
    icon: "Users",
    title: "Dedicated Development Teams",
    shortDescription: "Experienced developers for long-term product development.",
    description:
      "Extend your team with senior engineers, designers and product specialists who plug directly into your workflow and stay focused on your product long-term.",
    features: [
      "Dedicated engineering pods",
      "Flexible team scaling",
      "Direct communication with your team",
      "Senior-only staffing",
      "Process alignment with your tools",
      "Long-term product ownership",
    ],
    process: [
      { title: "Scoping", description: "Defining the roles and skills your product needs." },
      { title: "Team Assembly", description: "Matching senior engineers to your requirements." },
      { title: "Integration", description: "Embedding within your existing workflows and tools." },
      { title: "Delivery", description: "Consistent, accountable long-term output." },
    ],
    technologies: ["react", "nodedotjs", "typescript", "git"],
    relatedIndustries: ["saas", "professional-services", "fintech"],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
