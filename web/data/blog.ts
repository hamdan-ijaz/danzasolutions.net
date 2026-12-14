export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  authorImage: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-good-discovery-looks-like",
    title: "What a Good Discovery Process Actually Looks Like",
    excerpt:
      "Most failed software projects were doomed before a single line of code was written. Here's how we run discovery to avoid that.",
    category: "Process",
    date: "2026-06-12",
    readTime: "6 min read",
    author: "Danza Solutions Team",
    authorRole: "Engineering",
    authorImage: "1487412720507-e7ab37603c6f",
    content: [
      "The biggest predictor of a troubled software project isn't the technology choice — it's what happens before anyone writes code. A rushed or shallow discovery phase quietly sets a project up to fail months later, when the cost of change is far higher.",
      "Good discovery isn't a checklist exercise. It's a structured process of understanding the actual problem, the constraints around it, and the people who will use and maintain the resulting system. We treat it as engineering work, not a formality before engineering work begins.",
      "In practice, that means running focused workshops with stakeholders and end users, mapping existing workflows before proposing new ones, and explicitly documenting assumptions so they can be challenged early. We also insist on defining what success looks like in measurable terms before scoping a single feature.",
      "The output of discovery should be a shared understanding — not just a document. When engineering, design and the client are aligned on the problem, the build phase moves faster and with far fewer surprises.",
      "Skipping or rushing this stage to 'save time' almost always costs more time later, in the form of rework, scope disputes and missed expectations. Discovery is where the real risk of a software project gets managed.",
    ],
  },
  {
    slug: "building-design-systems-that-scale",
    title: "Building Design Systems That Actually Scale With Your Product",
    excerpt:
      "A design system is only valuable if teams actually use it. Here's how we build ones that survive contact with real product work.",
    category: "Design",
    date: "2026-05-28",
    readTime: "7 min read",
    author: "Danza Solutions Team",
    authorRole: "Design",
    authorImage: "1438761681033-6461ffad8d80",
    content: [
      "Design systems fail for a predictable reason: they're built as a side project, disconnected from the pressure of real product work, and then abandoned the moment a deadline gets tight.",
      "A design system that scales has to be built alongside real screens, not before them. We start by identifying genuinely reusable patterns from actual product work, rather than speculating about components a team might need someday.",
      "Governance matters as much as components. Without a clear owner and a lightweight process for proposing changes, design systems drift out of sync with the product within a few sprints. We build that process in from day one, not as an afterthought.",
      "Documentation should answer 'when do I use this' as clearly as 'how do I use this.' Component libraries without usage guidance tend to get misused, which erodes trust in the system faster than having no system at all.",
      "The best test of a design system isn't how comprehensive it looks in Storybook — it's whether a new engineer can ship a consistent, accessible screen on their first week without asking a designer for help.",
    ],
  },
  {
    slug: "nextjs-architecture-decisions",
    title: "The Next.js Architecture Decisions That Actually Matter",
    excerpt:
      "Rendering strategy, data fetching and folder structure choices that determine whether your Next.js app stays maintainable at scale.",
    category: "Engineering",
    date: "2026-05-10",
    readTime: "8 min read",
    author: "Danza Solutions Team",
    authorRole: "Engineering",
    authorImage: "1487412720507-e7ab37603c6f",
    content: [
      "Next.js gives teams a lot of flexibility, which is exactly why architecture decisions matter more, not less. The framework won't stop you from building something unmaintainable — that discipline has to come from the team.",
      "The first decision that matters is rendering strategy per route, not per app. Marketing pages, dashboards and highly dynamic views often have different needs, and treating the whole app as one rendering strategy usually leads to compromises everywhere.",
      "Data fetching patterns deserve the same intentionality. Co-locating data requirements with the components that need them, and being deliberate about caching boundaries, prevents the tangled waterfalls that make apps feel slow as they grow.",
      "Folder structure is less about following a trend and more about matching how your team actually thinks about the product — by feature, by route, or by domain. Whatever you choose, consistency matters more than the specific convention.",
      "Finally, treat server and client component boundaries as an architectural decision, not a default. Pushing interactivity only as far into the tree as it needs to go keeps bundles smaller and the app genuinely fast, not just fast in a Lighthouse report.",
    ],
  },
  {
    slug: "scaling-saas-infrastructure",
    title: "What Actually Breaks When You Scale a SaaS Product",
    excerpt:
      "The infrastructure and architecture decisions that quietly determine whether your SaaS product scales gracefully or falls over.",
    category: "Engineering",
    date: "2026-04-22",
    readTime: "7 min read",
    author: "Danza Solutions Team",
    authorRole: "Engineering",
    authorImage: "1438761681033-6461ffad8d80",
    content: [
      "Most SaaS products don't fail to scale because of a single dramatic architectural flaw. They fail because of a series of small shortcuts that compound as usage grows — and by the time the pain is visible, fixing it is expensive.",
      "Multi-tenancy decisions are usually the first to bite. Whether you isolate tenants at the database, schema or row level has consequences for performance, security and operational complexity that only become obvious under real load.",
      "Background jobs and queues are the second common failure point. Systems that work fine synchronously at low volume often need to become asynchronous well before teams expect, and retrofitting that pattern under pressure is painful.",
      "Observability is frequently underinvested in until it's urgently needed. Teams that can't see what's actually happening in production end up debugging scaling issues blind, which turns a manageable problem into an incident.",
      "The teams that scale gracefully treat infrastructure as a product concern from early on — not a problem to solve later. That doesn't mean over-engineering for scale you don't have yet; it means making decisions that are cheap to extend later.",
    ],
  },
  {
    slug: "hiring-engineers-that-actually-ship",
    title: "Hiring Engineers Who Actually Ship, Not Just Interview Well",
    excerpt:
      "Traditional interview processes often select for the wrong signal. Here's how we evaluate engineers for real-world delivery.",
    category: "Team",
    date: "2026-04-03",
    readTime: "5 min read",
    author: "Danza Solutions Team",
    authorRole: "People",
    authorImage: "1487412720507-e7ab37603c6f",
    content: [
      "There's a well-known gap between performing well in a whiteboard interview and reliably shipping production software under real constraints. Optimizing hiring for the former tends to select for the wrong traits.",
      "We put more weight on how candidates think through ambiguous, realistic problems than on algorithmic puzzle-solving speed. Client work rarely presents itself as a clean, well-specified problem — the ability to work through ambiguity matters more.",
      "Communication is evaluated as seriously as technical skill. Engineers on client projects need to explain trade-offs clearly to non-technical stakeholders, and that skill is a strong predictor of how smoothly a project will run.",
      "We also look closely at how candidates talk about past failures and trade-offs, not just successes. Engineers who can honestly reflect on what went wrong on previous projects tend to make better decisions on the next one.",
      "None of this makes hiring easier — it makes it more accurate. The goal isn't to fill a seat quickly; it's to build a team that clients trust to make good decisions when we're not in the room.",
    ],
  },
  {
    slug: "practical-ai-in-product-development",
    title: "Where AI Actually Belongs in Product Development Right Now",
    excerpt:
      "Beyond the hype: a practical look at where AI genuinely improves product development today, and where it doesn't yet.",
    category: "AI",
    date: "2026-03-15",
    readTime: "6 min read",
    author: "Danza Solutions Team",
    authorRole: "Engineering",
    authorImage: "1438761681033-6461ffad8d80",
    content: [
      "AI tooling has changed parts of how software gets built, but the honest picture is more specific than the hype suggests. Some parts of product development have genuinely improved; others remain largely unchanged, and pretending otherwise leads to poor decisions.",
      "Where we've seen real value is in accelerating well-defined, repetitive engineering tasks — scaffolding, test generation, and surfacing relevant context faster than manual searching. These are meaningful productivity gains, not gimmicks.",
      "Where AI is far less reliable is in the judgment-heavy parts of product work: understanding ambiguous business requirements, making architectural trade-offs, and knowing when to say no to a feature request. Those still require experienced humans.",
      "For client-facing AI features themselves, the same discipline applies as any other engineering decision — start from a real user problem, prototype fast, and evaluate rigorously rather than shipping a model integration because it's fashionable.",
      "The teams getting genuine value from AI treat it as a tool that changes how certain tasks get done, not as a replacement for product thinking. That distinction is the difference between a real productivity gain and an expensive novelty.",
    ],
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
