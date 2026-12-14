export type Job = {
  slug: string;
  title: string;
  department: string;
  type: string;
  location: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  benefits: string[];
};

export const jobs: Job[] = [
  {
    slug: "senior-react-developer",
    title: "Senior React Developer",
    department: "Engineering",
    type: "Full Time",
    location: "Remote",
    about:
      "We're looking for a Senior React Developer to help build production web applications for our clients — from architecture decisions through to shipped, maintainable code.",
    responsibilities: [
      "Build and maintain complex React/Next.js applications",
      "Collaborate with designers to implement pixel-accurate, accessible interfaces",
      "Participate in technical architecture decisions",
      "Review code and mentor mid-level engineers",
      "Work directly with clients during discovery and delivery",
    ],
    requirements: [
      "5+ years of professional React experience",
      "Strong TypeScript fundamentals",
      "Experience with Next.js and modern build tooling",
      "Comfortable working directly with clients",
      "Strong communication and documentation habits",
    ],
    niceToHave: [
      "Experience with design systems",
      "Familiarity with Node.js backend development",
      "Open source contributions",
    ],
    benefits: [
      "Fully remote, flexible working hours",
      "Competitive compensation",
      "Learning & development budget",
      "Paid time off",
      "Work on diverse, high-impact client projects",
    ],
  },
  {
    slug: "backend-engineer-nodejs",
    title: "Backend Engineer – Node.js",
    department: "Engineering",
    type: "Full Time",
    location: "Remote",
    about:
      "We're hiring a Backend Engineer to design and build scalable APIs and services powering client platforms across fintech, healthcare and SaaS.",
    responsibilities: [
      "Design and build scalable REST/GraphQL APIs",
      "Architect reliable data models and database schemas",
      "Implement authentication, authorization and security best practices",
      "Optimize application performance and reliability",
      "Collaborate closely with frontend and DevOps engineers",
    ],
    requirements: [
      "4+ years of backend development experience with Node.js",
      "Strong understanding of relational databases (PostgreSQL/MySQL)",
      "Experience designing production APIs",
      "Understanding of cloud infrastructure fundamentals",
      "Strong debugging and problem-solving skills",
    ],
    niceToHave: [
      "Experience with Docker and container orchestration",
      "Exposure to fintech or healthcare compliance requirements",
      "Experience with message queues or event-driven systems",
    ],
    benefits: [
      "Fully remote, flexible working hours",
      "Competitive compensation",
      "Learning & development budget",
      "Paid time off",
      "Work on diverse, high-impact client projects",
    ],
  },
  {
    slug: "product-designer-ui-ux",
    title: "Product Designer – UI/UX",
    department: "Design",
    type: "Full Time",
    location: "Remote",
    about:
      "We're looking for a Product Designer who can lead research-driven design work across client engagements, from early discovery through to polished, developer-ready interfaces.",
    responsibilities: [
      "Lead UX research and discovery for client projects",
      "Design wireframes, prototypes and high-fidelity interfaces",
      "Build and maintain design systems",
      "Collaborate closely with engineers during implementation",
      "Present design work directly to clients",
    ],
    requirements: [
      "4+ years of product design experience",
      "Strong portfolio demonstrating end-to-end product design",
      "Expert in Figma",
      "Experience conducting user research and usability testing",
      "Excellent communication and presentation skills",
    ],
    niceToHave: [
      "Front-end coding familiarity (HTML/CSS)",
      "Experience designing for SaaS or enterprise products",
      "Motion/interaction design experience",
    ],
    benefits: [
      "Fully remote, flexible working hours",
      "Competitive compensation",
      "Learning & development budget",
      "Paid time off",
      "Work on diverse, high-impact client projects",
    ],
  },
  {
    slug: "devops-engineer",
    title: "DevOps Engineer",
    department: "Engineering",
    type: "Full Time",
    location: "Remote",
    about:
      "We're hiring a DevOps Engineer to design and maintain cloud infrastructure and delivery pipelines across our client portfolio.",
    responsibilities: [
      "Design and maintain CI/CD pipelines",
      "Manage cloud infrastructure across client environments",
      "Implement monitoring, logging and alerting systems",
      "Harden infrastructure security and access controls",
      "Support engineering teams with deployment and scaling issues",
    ],
    requirements: [
      "4+ years of DevOps/infrastructure experience",
      "Strong experience with Docker and Kubernetes",
      "Experience with a major cloud provider (GCP preferred)",
      "Infrastructure-as-code experience (Terraform or similar)",
      "Solid understanding of security best practices",
    ],
    niceToHave: [
      "Experience across multiple cloud providers",
      "Scripting experience (Python/Bash)",
      "Experience supporting high-availability production systems",
    ],
    benefits: [
      "Fully remote, flexible working hours",
      "Competitive compensation",
      "Learning & development budget",
      "Paid time off",
      "Work on diverse, high-impact client projects",
    ],
  },
  {
    slug: "mobile-developer-react-native",
    title: "Mobile Developer – React Native",
    department: "Engineering",
    type: "Contract",
    location: "Remote",
    about:
      "We're looking for a contract Mobile Developer experienced with React Native to help build and ship cross-platform mobile applications for client projects.",
    responsibilities: [
      "Build cross-platform mobile applications with React Native/Expo",
      "Implement native integrations where required",
      "Optimize app performance across iOS and Android",
      "Handle App Store and Play Store submission processes",
      "Collaborate with design and backend teams",
    ],
    requirements: [
      "3+ years of React Native development experience",
      "Experience shipping apps to production on both platforms",
      "Strong TypeScript fundamentals",
      "Experience with Expo tooling",
      "Available for contract engagement with flexible hours",
    ],
    niceToHave: [
      "Native iOS/Android development experience",
      "Experience with offline-first app architecture",
      "Experience with push notification systems",
    ],
    benefits: [
      "Fully remote, flexible schedule",
      "Competitive contract compensation",
      "Opportunity to convert to full-time",
      "Work on diverse, high-impact client projects",
    ],
  },
];

export function getJobBySlug(slug: string) {
  return jobs.find((j) => j.slug === slug);
}
