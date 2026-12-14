export type TeamMember = {
  name: string;
  role: string;
  image: string;
  linkedin: string;
  bio?: string;
};

export const teamPreview: TeamMember[] = [
  {
    name: "Daniel Rossi",
    role: "Founder & CEO",
    image: "1500648767791-00dcc994a43e",
    linkedin: "https://linkedin.com",
    bio: "Started Danza in 2016 after a decade building products for other people's companies. Still writes code and sits in on client calls every week.",
  },
  {
    name: "Elena Marchetti",
    role: "Head of Engineering",
    image: "1544005313-94ddf0286df2",
    linkedin: "https://linkedin.com",
    bio: "Leads engineering standards across every client team — architecture reviews, hiring bar, and the systems that keep delivery predictable at scale.",
  },
  {
    name: "Marcus Reyes",
    role: "Head of Product Design",
    image: "1508214751196-bcfd4ca60f91",
    linkedin: "https://linkedin.com",
    bio: "Shapes the design process behind every engagement, from first wireframe to the design system that ships with the product.",
  },
  {
    name: "Sofia Alvarez",
    role: "Director of Client Success",
    image: "1580489944761-15a19d654956",
    linkedin: "https://linkedin.com",
    bio: "The first and last call on every project — makes sure what we build maps back to the outcome the client actually needed.",
  },
];
