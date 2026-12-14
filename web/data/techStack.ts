export type TechItem = {
  name: string;
  slug: string;
};

export type TechCategory = {
  category: string;
  items: TechItem[];
};

export const techStack: TechCategory[] = [
  {
    category: "Frontend",
    items: [
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "nextdotjs" },
      { name: "Vue", slug: "vuedotjs" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", slug: "nodedotjs" },
      { name: "Laravel", slug: "laravel" },
      { name: "Python", slug: "python" },
    ],
  },
  {
    category: "Mobile",
    items: [
      { name: "React Native", slug: "react" },
      { name: "Flutter", slug: "flutter" },
      { name: "Expo", slug: "expo" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MySQL", slug: "mysql" },
      { name: "MongoDB", slug: "mongodb" },
    ],
  },
  {
    category: "Cloud",
    items: [
      { name: "Docker", slug: "docker" },
      { name: "Google Cloud", slug: "googlecloud" },
      { name: "Kubernetes", slug: "kubernetes" },
    ],
  },
];

export const trustedByLogos: TechItem[] = [
  { name: "Google Cloud", slug: "googlecloud" },
  { name: "Stripe", slug: "stripe" },
  { name: "Shopify", slug: "shopify" },
  { name: "GitHub", slug: "github" },
  { name: "Docker", slug: "docker" },
  { name: "Vercel", slug: "vercel" },
  { name: "Figma", slug: "figma" },
];
