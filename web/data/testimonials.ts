export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  image: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Danza rebuilt how our finance team works. What used to take days now happens in real time, and the platform scales with every new market we enter.",
    name: "Client Finance Director",
    role: "VP of Finance",
    company: "Financial Services Client",
    image: "1502685104226-ee32379fefbe",
    rating: 5,
  },
  {
    quote:
      "The platform transformed daily operations across every clinic. Our staff spends less time on admin and more time with patients.",
    name: "Client Operations Lead",
    role: "Director of Operations",
    company: "Healthcare Provider",
    image: "1531123897727-8f129e1688ce",
    rating: 5,
  },
  {
    quote:
      "We went through our biggest sale ever without a single outage, and conversion is up dramatically since launch. Danza felt like an extension of our own team.",
    name: "Client E-Commerce Manager",
    role: "Head of E-Commerce",
    company: "Retail Brand",
    image: "1472099645785-5658abf4ff4e",
    rating: 5,
  },
];
