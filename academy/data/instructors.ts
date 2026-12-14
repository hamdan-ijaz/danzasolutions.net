export type Instructor = {
  slug: string;
  name: string;
  role: string;
  yearsExperience: number;
  bio: string;
  image: string;
  linkedin: string;
};

const portrait = (id: string) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`;

export const instructors: Instructor[] = [
  {
    slug: "john-doe",
    name: "John Doe",
    role: "Full Stack Developer",
    yearsExperience: 9,
    bio: "John has spent nearly a decade building production web applications with React, Next.js and Node.js for startups and enterprise clients alike. He leads the React & Next.js bootcamp with a focus on real-world architecture.",
    image: portrait("1544725176-7c40e5a71c5e"),
    linkedin: "https://www.linkedin.com/company/danza-solutions",
  },
  {
    slug: "sarah-johnson",
    name: "Sarah Johnson",
    role: "UI/UX Designer",
    yearsExperience: 7,
    bio: "Sarah is a product designer who has shipped interfaces for fintech and healthcare platforms. She teaches design systems, prototyping and the practical craft behind interfaces people love to use.",
    image: portrait("1489980557514-251d61e3eeb6"),
    linkedin: "https://www.linkedin.com/company/danza-solutions",
  },
  {
    slug: "michael-lee",
    name: "Michael Lee",
    role: "DevOps Engineer",
    yearsExperience: 8,
    bio: "Michael builds and hardens cloud infrastructure for high-traffic applications. He teaches Docker, Kubernetes and CI/CD pipelines the same way he runs them in production.",
    image: portrait("1544717297-fa95b6ee9643"),
    linkedin: "https://www.linkedin.com/company/danza-solutions",
  },
  {
    slug: "david-smith",
    name: "David Smith",
    role: "Backend Developer",
    yearsExperience: 10,
    bio: "David specializes in scalable APIs and database architecture, having built backend systems for companies processing millions of requests a day. He leads the Node.js backend program.",
    image: portrait("1552058544-f2b08422138a"),
    linkedin: "https://www.linkedin.com/company/danza-solutions",
  },
  {
    slug: "emma-wilson",
    name: "Emma Wilson",
    role: "Data Scientist",
    yearsExperience: 7,
    bio: "Emma works at the intersection of data engineering and applied machine learning. She brings a rigorous, project-driven approach to teaching Python for real-world problem solving.",
    image: portrait("1570295999919-56ceb5ecca61"),
    linkedin: "https://www.linkedin.com/company/danza-solutions",
  },
  {
    slug: "james-brown",
    name: "James Brown",
    role: "Mobile Developer",
    yearsExperience: 6,
    bio: "James has shipped cross-platform mobile apps used by hundreds of thousands of users. He focuses on practical, ship-it engineering rather than theory alone.",
    image: portrait("1519085360753-af0119f7cbe7"),
    linkedin: "https://www.linkedin.com/company/danza-solutions",
  },
  {
    slug: "olivia-carter",
    name: "Olivia Carter",
    role: "Frontend Developer",
    yearsExperience: 6,
    bio: "Olivia is obsessed with performant, accessible interfaces. She has led frontend teams at product companies and now teaches modern component architecture and state management.",
    image: portrait("1607990281513-2c110a25bd8c"),
    linkedin: "https://www.linkedin.com/company/danza-solutions",
  },
  {
    slug: "ryan-cooper",
    name: "Ryan Cooper",
    role: "Python Instructor",
    yearsExperience: 9,
    bio: "Ryan has taught thousands of students to write clean, production-grade Python, drawing on his background building automation and backend systems for enterprise clients.",
    image: portrait("1615813967515-e1838c1c5116"),
    linkedin: "https://www.linkedin.com/company/danza-solutions",
  },
];

export function getInstructorBySlug(slug: string): Instructor | undefined {
  return instructors.find((instructor) => instructor.slug === slug);
}
