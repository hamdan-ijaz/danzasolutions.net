export type CurriculumWeek = {
  week: number;
  title: string;
  lessons: number;
  hours: number;
  topics: string[];
};

export type CourseProject = {
  label: string;
  title: string;
  description: string;
};

export type CourseReview = {
  name: string;
  role: string;
  rating: number;
  text: string;
};

export type CourseFaq = {
  question: string;
  answer: string;
};

export type CourseCategory =
  | "Development"
  | "Design"
  | "AI"
  | "Cloud"
  | "Mobile"
  | "Career";

export type CourseThumbnailTheme = {
  icon: string;
  secondaryIcon?: string;
  from: string;
  to: string;
  glow: string;
};

export type Course = {
  slug: string;
  title: string;
  shortTitle: string;
  category: CourseCategory;
  tags: string[];
  tagline: string;
  level: string;
  duration: string;
  durationWeeks: number;
  lessons: number;
  projectsCount: number;
  students: number;
  price: number;
  rating: number;
  reviewsCount: number;
  certificate: boolean;
  thumbnail: CourseThumbnailTheme;
  overview: string;
  whatYouWillLearn: string[];
  skills: string[];
  curriculum: CurriculumWeek[];
  projects: CourseProject[];
  tools: string[];
  instructorSlug: string;
  requirements: string[];
  whoIsThisFor: string[];
  certificateBlurb: string;
  reviews: CourseReview[];
  faq: CourseFaq[];
};

export const courses: Course[] = [
  {
    slug: "react-nextjs",
    title: "React & Next.js Full-Stack Developer Bootcamp",
    shortTitle: "React & Next.js",
    category: "Development",
    tags: ["Full-Stack Development"],
    tagline:
      "Build production-ready web applications using React, Next.js and modern tooling.",
    level: "Beginner → Advanced",
    duration: "12 Weeks",
    durationWeeks: 12,
    lessons: 48,
    projectsCount: 8,
    students: 4200,
    price: 149,
    rating: 4.9,
    reviewsCount: 312,
    certificate: true,
    thumbnail: {
      icon: "react",
      from: "#1e1b4b",
      to: "#4c1d95",
      glow: "rgba(139,92,246,0.35)",
    },
    overview:
      "This bootcamp takes you from web fundamentals to a job-ready full-stack developer, building production-grade applications with React, Next.js, and a modern backend stack. You'll move past tutorials and ship real, deployed products — an admin dashboard, an e-commerce platform, an authentication system and a full SaaS application — while learning the architecture decisions professional teams make every day.",
    whatYouWillLearn: [
      "Build fast, accessible interfaces with React 19 and modern component patterns",
      "Architect full-stack applications with Next.js App Router, layouts and server actions",
      "Fetch, cache and mutate data with server and client components",
      "Implement authentication, authorization and protected routes from scratch",
      "Design and query relational databases for real application data",
      "Style production UIs with Tailwind CSS and reusable design systems",
      "Deploy, monitor and optimize applications for real-world traffic",
      "Debug, test and ship code the way professional engineering teams do",
    ],
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Authentication",
      "PostgreSQL",
      "Git & GitHub",
      "Deployment",
    ],
    curriculum: [
      {
        week: 1,
        title: "Web Development Foundations",
        lessons: 4,
        hours: 5,
        topics: [
          "How the web works: HTTP, DNS and browsers",
          "Modern HTML & semantic markup",
          "CSS layout with Flexbox and Grid",
          "Developer environment & Git basics",
        ],
      },
      {
        week: 2,
        title: "JavaScript Fundamentals",
        lessons: 5,
        hours: 7,
        topics: [
          "Variables, types and control flow",
          "Functions, scope and closures",
          "Arrays, objects and modern ES syntax",
          "The DOM and event handling",
          "Introduction to TypeScript",
        ],
      },
      {
        week: 3,
        title: "React Fundamentals",
        lessons: 6,
        hours: 8,
        topics: [
          "Components, JSX and props",
          "Rendering lists and conditional UI",
          "Handling events and forms",
          "Thinking in components",
          "Project: Interactive UI kit",
          "Debugging with React DevTools",
        ],
      },
      {
        week: 4,
        title: "Components & State",
        lessons: 5,
        hours: 7,
        topics: [
          "useState, useEffect and the component lifecycle",
          "Lifting state up and prop drilling",
          "Context API for shared state",
          "Custom hooks",
          "Project: Multi-step form wizard",
        ],
      },
      {
        week: 5,
        title: "APIs & Async JavaScript",
        lessons: 4,
        hours: 6,
        topics: [
          "Promises, async/await and error handling",
          "Fetching and caching data client-side",
          "Loading, error and empty states",
          "Project: Weather & data dashboard",
        ],
      },
      {
        week: 6,
        title: "Next.js",
        lessons: 6,
        hours: 8,
        topics: [
          "App Router, file-based routing and layouts",
          "Server vs client components",
          "Data fetching and streaming",
          "Server actions and mutations",
          "Metadata, SEO and image optimization",
          "Project: Marketing site with CMS content",
        ],
      },
      {
        week: 7,
        title: "Authentication",
        lessons: 4,
        hours: 6,
        topics: [
          "Sessions, JWTs and cookies",
          "Building sign up, login and logout flows",
          "Protected routes and middleware",
          "Project: Authentication System",
        ],
      },
      {
        week: 8,
        title: "Database & Backend",
        lessons: 5,
        hours: 8,
        topics: [
          "Relational data modeling with PostgreSQL",
          "Querying and migrations",
          "Building REST API routes in Next.js",
          "Validation and error handling",
          "Project: Admin Dashboard",
        ],
      },
      {
        week: 9,
        title: "Deployment",
        lessons: 4,
        hours: 5,
        topics: [
          "Environment variables and secrets",
          "Deploying to Vercel",
          "CI basics with GitHub Actions",
          "Monitoring and logging in production",
        ],
      },
      {
        week: 10,
        title: "Production Project",
        lessons: 6,
        hours: 10,
        topics: [
          "Planning a full-stack SaaS application",
          "Payments and subscription basics",
          "Building the E-Commerce Platform project",
          "Building the SaaS Application project",
          "Code review and refactoring",
          "Performance profiling",
        ],
      },
      {
        week: 11,
        title: "Performance & SEO",
        lessons: 4,
        hours: 5,
        topics: [
          "Core Web Vitals and lighthouse audits",
          "Image, font and bundle optimization",
          "Structured data and technical SEO",
          "Accessibility auditing",
        ],
      },
      {
        week: 12,
        title: "Final Project & Certification",
        lessons: 4,
        hours: 8,
        topics: [
          "Scoping and building your capstone application",
          "Peer and instructor code review",
          "Deploying your final production build",
          "Certification & portfolio presentation",
        ],
      },
    ],
    projects: [
      {
        label: "Project 01",
        title: "Admin Dashboard",
        description:
          "A data-heavy internal dashboard with authentication, tables, charts and role-based access.",
      },
      {
        label: "Project 02",
        title: "E-Commerce Platform",
        description:
          "A full storefront with product catalog, cart, checkout flow and order management.",
      },
      {
        label: "Project 03",
        title: "Authentication System",
        description:
          "A standalone auth service with sessions, protected routes and account management.",
      },
      {
        label: "Project 04",
        title: "SaaS Application",
        description:
          "A multi-tenant SaaS product with billing, onboarding and a settings dashboard.",
      },
      {
        label: "Final Project",
        title: "Production-Ready Full-Stack Application",
        description:
          "A capstone application combining everything you've learned, deployed to production and reviewed by instructors.",
      },
    ],
    tools: ["react", "nextdotjs", "typescript", "tailwindcss", "postgresql", "git", "github", "vercel"],
    instructorSlug: "john-doe",
    requirements: [
      "A laptop capable of running a modern code editor (Windows, macOS or Linux)",
      "Basic computer literacy — no prior coding experience required",
      "Willingness to commit 8-10 hours per week",
    ],
    whoIsThisFor: [
      "Beginners who want a structured path into professional software development",
      "Self-taught developers looking to fill gaps and build a strong portfolio",
      "Career switchers targeting full-stack developer roles",
      "Developers who want hands-on experience with the modern React/Next.js stack",
    ],
    certificateBlurb:
      "Earn a Danza Academy Certificate of Completion after submitting your final capstone project. Share it on LinkedIn and include it in your job applications.",
    reviews: [
      {
        name: "Amara Chen",
        role: "Now Frontend Developer at a fintech startup",
        rating: 5,
        text: "This bootcamp is the reason I got my first developer job. The projects are exactly what I talk about in interviews.",
      },
      {
        name: "Diego Alvarez",
        role: "Career switcher, ex-teacher",
        rating: 5,
        text: "John explains the 'why' behind every decision, not just the 'how'. I finally understand how full-stack apps actually fit together.",
      },
      {
        name: "Priya Nair",
        role: "Freelance web developer",
        rating: 4,
        text: "Extremely thorough. The Next.js and authentication weeks alone were worth the price of the course.",
      },
      {
        name: "Tom Becker",
        role: "CS student",
        rating: 5,
        text: "Way more practical than my university courses. Building real deployed projects made everything click.",
      },
    ],
    faq: [
      {
        question: "Do I need prior programming experience?",
        answer:
          "No. The first three weeks build your JavaScript and React fundamentals from the ground up before moving into advanced topics.",
      },
      {
        question: "How much time should I commit each week?",
        answer:
          "Most students spend 8-10 hours per week between lessons and projects. The course is self-paced, so you can go faster or slower.",
      },
      {
        question: "Will I build a portfolio I can show employers?",
        answer:
          "Yes. You'll leave with five deployed, production-quality projects including a full SaaS application and e-commerce platform.",
      },
      {
        question: "Is there support if I get stuck?",
        answer:
          "Yes, you'll have access to instructor office hours and a student community for code reviews and questions.",
      },
      {
        question: "Do I get lifetime access?",
        answer:
          "Yes. Enrollment includes lifetime access to all lessons, project files and future course updates.",
      },
    ],
  },
  {
    slug: "nextjs-complete-guide",
    title: "Next.js Complete Guide",
    shortTitle: "Next.js Complete Guide",
    category: "Development",
    tags: ["Web Development"],
    tagline:
      "Master the Next.js App Router and ship fast, production-grade React applications.",
    level: "Intermediate",
    duration: "10 Weeks",
    durationWeeks: 10,
    lessons: 40,
    projectsCount: 5,
    students: 3300,
    price: 129,
    rating: 4.8,
    reviewsCount: 201,
    certificate: true,
    thumbnail: {
      icon: "nextdotjs",
      from: "#000000",
      to: "#1f2937",
      glow: "rgba(99,102,241,0.3)",
    },
    overview:
      "A focused, deep dive into Next.js for developers who already know React. You'll master the App Router, server components, caching, server actions and production deployment by building five real applications, from a marketing site to a deployed SaaS dashboard.",
    whatYouWillLearn: [
      "Master the App Router: layouts, routing, parallel and intercepting routes",
      "Understand server vs client components and when to use each",
      "Fetch, cache and revalidate data with the App Router data model",
      "Build mutations with server actions and form handling",
      "Style scalable UIs with Tailwind CSS and component composition",
      "Integrate authentication and a real database",
      "Optimize for Core Web Vitals, SEO and metadata",
      "Deploy and monitor a production Next.js application",
    ],
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Server Components",
      "Server Actions",
      "Tailwind CSS",
      "SEO",
    ],
    curriculum: [
      {
        week: 1,
        title: "Next.js Fundamentals & App Router",
        lessons: 4,
        hours: 5,
        topics: [
          "Project setup and file-based routing",
          "Layouts, templates and nested routes",
          "Static vs dynamic rendering",
          "Linking and navigation",
        ],
      },
      {
        week: 2,
        title: "Routing, Layouts & Navigation",
        lessons: 4,
        hours: 6,
        topics: [
          "Dynamic and catch-all routes",
          "Route groups and parallel routes",
          "Loading and error boundaries",
          "Project: Multi-section marketing site",
        ],
      },
      {
        week: 3,
        title: "Server & Client Components",
        lessons: 4,
        hours: 6,
        topics: [
          "The server/client component mental model",
          "Composing client islands inside server trees",
          "Passing data across the boundary",
          "Common pitfalls and anti-patterns",
        ],
      },
      {
        week: 4,
        title: "Data Fetching & Caching",
        lessons: 4,
        hours: 6,
        topics: [
          "Fetching data in server components",
          "Request memoization and the Next.js cache",
          "Revalidation strategies (time-based and on-demand)",
          "Streaming and Suspense boundaries",
        ],
      },
      {
        week: 5,
        title: "Server Actions & Mutations",
        lessons: 4,
        hours: 6,
        topics: [
          "Defining and calling server actions",
          "Form handling and progressive enhancement",
          "Optimistic UI updates",
          "Project: Full-stack blog platform",
        ],
      },
      {
        week: 6,
        title: "Styling & UI Systems",
        lessons: 4,
        hours: 5,
        topics: [
          "Tailwind CSS v4 in a Next.js project",
          "Building a reusable component library",
          "Theming and dark mode",
          "Animating with Framer Motion",
        ],
      },
      {
        week: 7,
        title: "Authentication & Authorization",
        lessons: 4,
        hours: 6,
        topics: [
          "Session-based auth in the App Router",
          "Middleware for route protection",
          "Role-based access control",
          "Project: Dashboard with protected routes",
        ],
      },
      {
        week: 8,
        title: "Database Integration",
        lessons: 4,
        hours: 6,
        topics: [
          "Connecting to PostgreSQL",
          "Data modeling for a real application",
          "Building typed API routes",
          "Project: E-commerce storefront",
        ],
      },
      {
        week: 9,
        title: "Performance, SEO & Metadata",
        lessons: 4,
        hours: 5,
        topics: [
          "The Metadata API and Open Graph",
          "Image and font optimization",
          "Bundle analysis and code splitting",
          "Lighthouse and Core Web Vitals",
        ],
      },
      {
        week: 10,
        title: "Deployment & Production Best Practices",
        lessons: 4,
        hours: 6,
        topics: [
          "Deploying to Vercel",
          "Environment configuration and secrets",
          "Monitoring and error tracking",
          "Final Project: Production SaaS deployment",
        ],
      },
    ],
    projects: [
      {
        label: "Project 01",
        title: "Marketing Site with CMS Content",
        description: "A fast, SEO-optimized marketing site backed by structured content.",
      },
      {
        label: "Project 02",
        title: "Full-Stack Blog Platform",
        description: "A blog with server actions for authoring, comments and publishing.",
      },
      {
        label: "Project 03",
        title: "Dashboard with Protected Routes",
        description: "A role-aware dashboard using middleware and session auth.",
      },
      {
        label: "Project 04",
        title: "E-Commerce Storefront",
        description: "A storefront with a real database, cart and checkout flow.",
      },
      {
        label: "Final Project",
        title: "Production SaaS Deployment",
        description: "A deployed, monitored SaaS application built end-to-end with the App Router.",
      },
    ],
    tools: ["nextdotjs", "react", "typescript", "tailwindcss", "postgresql", "vercel", "git"],
    instructorSlug: "john-doe",
    requirements: [
      "Working knowledge of React (components, props, state)",
      "Comfortable with JavaScript ES6+ syntax",
      "A code editor and Node.js installed",
    ],
    whoIsThisFor: [
      "React developers ready to specialize in Next.js",
      "Frontend developers moving into full-stack roles",
      "Teams standardizing on the App Router",
    ],
    certificateBlurb:
      "Complete all five projects to earn your Danza Academy Next.js Complete Guide certificate.",
    reviews: [
      {
        name: "Nina Torres",
        role: "Frontend Developer",
        rating: 5,
        text: "Finally a course that goes deep on server components instead of glossing over them.",
      },
      {
        name: "Sam Okafor",
        role: "Full-stack developer",
        rating: 5,
        text: "The caching and revalidation week alone cleared up months of confusion.",
      },
      {
        name: "Lena Kowalski",
        role: "Product engineer",
        rating: 4,
        text: "Dense but well organized. The final SaaS deployment project ties everything together nicely.",
      },
    ],
    faq: [
      {
        question: "Do I need to know React first?",
        answer:
          "Yes, this course assumes working knowledge of React fundamentals like components, props and state.",
      },
      {
        question: "Does this cover the App Router or Pages Router?",
        answer: "This course is fully focused on the modern App Router.",
      },
      {
        question: "Is a database included in the course?",
        answer:
          "Yes, you'll connect a real PostgreSQL database in weeks 8 and 9 while building the e-commerce project.",
      },
      {
        question: "How long do I have access?",
        answer: "Lifetime access, including future updates as Next.js evolves.",
      },
    ],
  },
  {
    slug: "nodejs-backend",
    title: "Node.js Backend Development",
    shortTitle: "Node.js Backend",
    category: "Development",
    tags: ["Backend Development"],
    tagline:
      "Design, build and deploy production APIs and services with Node.js.",
    level: "Intermediate",
    duration: "10 Weeks",
    durationWeeks: 10,
    lessons: 38,
    projectsCount: 5,
    students: 3100,
    price: 129,
    rating: 4.7,
    reviewsCount: 178,
    certificate: true,
    thumbnail: {
      icon: "nodedotjs",
      from: "#04120b",
      to: "#0f2e1d",
      glow: "rgba(34,197,94,0.28)",
    },
    overview:
      "Learn to design, build, test and deploy backend systems the way professional teams do. You'll build REST APIs, integrate SQL and NoSQL databases, add authentication, and ship a production-ready platform with monitoring and Docker support.",
    whatYouWillLearn: [
      "Design clean, versioned REST APIs with Express",
      "Model and query data with PostgreSQL and MongoDB",
      "Implement JWT and OAuth-based authentication",
      "Add caching, rate limiting and background jobs",
      "Write unit and integration tests for backend services",
      "Build microservice-style architectures with message queues",
      "Containerize and deploy services with Docker",
      "Monitor and debug services running in production",
    ],
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Authentication",
      "Docker",
      "Testing",
    ],
    curriculum: [
      {
        week: 1,
        title: "Node.js & JavaScript Runtime Fundamentals",
        lessons: 4,
        hours: 5,
        topics: [
          "The event loop and non-blocking I/O",
          "Modules, npm and project structure",
          "Working with the file system and streams",
          "Debugging Node applications",
        ],
      },
      {
        week: 2,
        title: "Express & REST API Design",
        lessons: 4,
        hours: 6,
        topics: [
          "Routing and controllers in Express",
          "REST conventions and versioning",
          "Request/response lifecycle",
          "Project: Task Management API",
        ],
      },
      {
        week: 3,
        title: "Middleware, Validation & Error Handling",
        lessons: 4,
        hours: 5,
        topics: [
          "Custom middleware and composition",
          "Input validation and sanitization",
          "Centralized error handling",
          "Logging best practices",
        ],
      },
      {
        week: 4,
        title: "Databases with PostgreSQL & MongoDB",
        lessons: 4,
        hours: 7,
        topics: [
          "Relational modeling with PostgreSQL",
          "Document modeling with MongoDB",
          "Query optimization and indexing",
          "Project: E-Commerce Backend",
        ],
      },
      {
        week: 5,
        title: "Authentication & Authorization",
        lessons: 4,
        hours: 6,
        topics: [
          "JWT-based authentication",
          "OAuth and third-party login",
          "Role-based access control",
          "Project: Authentication Microservice",
        ],
      },
      {
        week: 6,
        title: "Caching & Performance",
        lessons: 3,
        hours: 5,
        topics: [
          "Redis for caching and sessions",
          "Rate limiting and throttling",
          "Load testing basics",
        ],
      },
      {
        week: 7,
        title: "Testing",
        lessons: 4,
        hours: 5,
        topics: [
          "Unit testing with Jest",
          "Integration testing API routes",
          "Mocking external services",
          "Test-driven development workflow",
        ],
      },
      {
        week: 8,
        title: "Message Queues & Background Jobs",
        lessons: 3,
        hours: 5,
        topics: [
          "Queues with BullMQ/Redis",
          "Scheduling background jobs",
          "Project: Real-time Chat Service",
        ],
      },
      {
        week: 9,
        title: "Microservices & GraphQL",
        lessons: 4,
        hours: 6,
        topics: [
          "Splitting a monolith into services",
          "Service-to-service communication",
          "Building a GraphQL layer",
          "API gateway patterns",
        ],
      },
      {
        week: 10,
        title: "Deployment, Docker & Monitoring",
        lessons: 4,
        hours: 6,
        topics: [
          "Containerizing services with Docker",
          "CI/CD for backend deployments",
          "Monitoring, logging and alerting",
          "Final Project: Production-Ready REST API Platform",
        ],
      },
    ],
    projects: [
      {
        label: "Project 01",
        title: "Task Management API",
        description: "A versioned REST API with authentication and role-based permissions.",
      },
      {
        label: "Project 02",
        title: "E-Commerce Backend",
        description: "Product, order and inventory services backed by PostgreSQL and MongoDB.",
      },
      {
        label: "Project 03",
        title: "Authentication Microservice",
        description: "A standalone auth service issuing and validating JWTs across services.",
      },
      {
        label: "Project 04",
        title: "Real-time Chat Service",
        description: "A WebSocket-based chat service backed by a message queue.",
      },
      {
        label: "Final Project",
        title: "Production-Ready REST API Platform",
        description: "A containerized, monitored API platform deployed end-to-end.",
      },
    ],
    tools: ["nodedotjs", "typescript", "postgresql", "mongodb", "docker", "git", "github"],
    instructorSlug: "david-smith",
    requirements: [
      "Comfortable with JavaScript fundamentals",
      "Basic command line familiarity",
      "A code editor and Node.js installed",
    ],
    whoIsThisFor: [
      "Frontend developers looking to become full-stack",
      "Developers who want to specialize in backend/API engineering",
      "Engineers preparing for backend developer interviews",
    ],
    certificateBlurb:
      "Finish all five backend projects to earn your Danza Academy Node.js Backend Development certificate.",
    reviews: [
      {
        name: "Grace Kim",
        role: "Backend Developer",
        rating: 5,
        text: "The testing and microservices weeks are gold. Very close to how we actually work at my job.",
      },
      {
        name: "Victor Hugo",
        role: "Full-stack developer",
        rating: 4,
        text: "Solid, practical course. Would have liked a bit more on GraphQL, but overall great value.",
      },
      {
        name: "Aisha Bello",
        role: "Junior backend engineer",
        rating: 5,
        text: "Went from barely understanding Express to shipping a containerized API platform.",
      },
    ],
    faq: [
      {
        question: "Does this course cover both SQL and NoSQL databases?",
        answer: "Yes, you'll work with PostgreSQL and MongoDB across different projects.",
      },
      {
        question: "Is Docker required knowledge beforehand?",
        answer: "No, Docker is introduced from scratch in week 10.",
      },
      {
        question: "Will I learn testing?",
        answer: "Yes, week 7 is dedicated to unit and integration testing with Jest.",
      },
      {
        question: "What if I already know Express basics?",
        answer:
          "You can move quickly through weeks 1-3 and spend more time on databases, auth and microservices.",
      },
    ],
  },
  {
    slug: "python-mastery",
    title: "Python Programming Mastery",
    shortTitle: "Python Mastery",
    category: "Development",
    tags: ["Programming", "Data"],
    tagline:
      "Go from Python fundamentals to data analysis, web apps and machine learning.",
    level: "Beginner → Advanced",
    duration: "12 Weeks",
    durationWeeks: 12,
    lessons: 45,
    projectsCount: 6,
    students: 5100,
    price: 139,
    rating: 4.9,
    reviewsCount: 402,
    certificate: true,
    thumbnail: {
      icon: "python",
      from: "#0b1e33",
      to: "#1c2a4a",
      glow: "rgba(56,189,248,0.28)",
    },
    overview:
      "A complete Python journey — from core syntax to data analysis, web development and an introduction to machine learning. You'll build six real projects, including a Django web app and a working machine learning model, and finish with a capstone that ties it all together.",
    whatYouWillLearn: [
      "Write clean, idiomatic Python from first principles",
      "Work confidently with data structures, OOP and error handling",
      "Automate tasks and consume real-world APIs",
      "Analyze and visualize data with Pandas, NumPy and Matplotlib",
      "Build a web application with Django or Flask",
      "Query databases directly from Python",
      "Train and evaluate a basic machine learning model",
      "Ship a complete, portfolio-ready capstone project",
    ],
    skills: [
      "Python",
      "OOP",
      "Pandas",
      "NumPy",
      "Django",
      "SQL",
      "Automation",
      "Machine Learning",
    ],
    curriculum: [
      {
        week: 1,
        title: "Python Foundations & Syntax",
        lessons: 4,
        hours: 5,
        topics: [
          "Variables, types and operators",
          "Control flow: conditionals and loops",
          "Writing and calling functions",
          "Setting up your Python environment",
        ],
      },
      {
        week: 2,
        title: "Data Structures & Control Flow",
        lessons: 4,
        hours: 6,
        topics: [
          "Lists, tuples, sets and dictionaries",
          "Comprehensions",
          "Iterators and generators",
          "Project: Command-line utility",
        ],
      },
      {
        week: 3,
        title: "Functions, Modules & OOP",
        lessons: 4,
        hours: 6,
        topics: [
          "Classes, objects and inheritance",
          "Modules and packages",
          "Writing reusable, testable code",
          "Virtual environments and pip",
        ],
      },
      {
        week: 4,
        title: "File Handling & Error Management",
        lessons: 3,
        hours: 5,
        topics: [
          "Reading and writing files (CSV, JSON)",
          "Exceptions and error handling",
          "Logging basics",
        ],
      },
      {
        week: 5,
        title: "Working with APIs & Web Scraping",
        lessons: 4,
        hours: 6,
        topics: [
          "Making HTTP requests with Requests",
          "Parsing HTML with BeautifulSoup",
          "Authentication and rate limits",
          "Project: Automation Script Suite",
        ],
      },
      {
        week: 6,
        title: "Data Analysis with Pandas & NumPy",
        lessons: 4,
        hours: 7,
        topics: [
          "DataFrames and Series",
          "Cleaning and transforming data",
          "Aggregation and grouping",
          "Project: Data Analysis Dashboard",
        ],
      },
      {
        week: 7,
        title: "Data Visualization",
        lessons: 3,
        hours: 5,
        topics: [
          "Charts with Matplotlib and Seaborn",
          "Building an interactive dashboard",
          "Telling stories with data",
        ],
      },
      {
        week: 8,
        title: "Web Development with Django/Flask",
        lessons: 4,
        hours: 7,
        topics: [
          "Routing, views and templates",
          "Models and the ORM",
          "Forms and authentication",
          "Project: Django Web Application",
        ],
      },
      {
        week: 9,
        title: "Databases & SQL with Python",
        lessons: 4,
        hours: 6,
        topics: [
          "SQL fundamentals",
          "Connecting Python to PostgreSQL",
          "Migrations and schema design",
          "Query optimization basics",
        ],
      },
      {
        week: 10,
        title: "Automation & Scripting",
        lessons: 3,
        hours: 5,
        topics: [
          "Scheduling and cron-style automation",
          "Working with spreadsheets and email",
          "Packaging scripts for reuse",
        ],
      },
      {
        week: 11,
        title: "Intro to Machine Learning",
        lessons: 4,
        hours: 7,
        topics: [
          "Supervised learning basics with scikit-learn",
          "Training and evaluating a model",
          "Feature engineering fundamentals",
          "Project: Machine Learning Model",
        ],
      },
      {
        week: 12,
        title: "Capstone Project & Certification",
        lessons: 4,
        hours: 8,
        topics: [
          "Scoping your capstone application",
          "Building an end-to-end Python application",
          "Code review and polish",
          "Certification & presentation",
        ],
      },
    ],
    projects: [
      {
        label: "Project 01",
        title: "Automation Script Suite",
        description: "A collection of scripts automating real repetitive tasks and API workflows.",
      },
      {
        label: "Project 02",
        title: "Data Analysis Dashboard",
        description: "An interactive dashboard analyzing a real-world dataset with Pandas.",
      },
      {
        label: "Project 03",
        title: "Web Scraper & API Client",
        description: "A tool that gathers and normalizes data from public APIs and websites.",
      },
      {
        label: "Project 04",
        title: "Django Web Application",
        description: "A full web app with authentication, models and a working admin panel.",
      },
      {
        label: "Project 05",
        title: "Machine Learning Model",
        description: "A trained and evaluated classification model with a simple prediction API.",
      },
      {
        label: "Final Project",
        title: "End-to-End Python Application",
        description: "A capstone project combining data, web and automation skills into one product.",
      },
    ],
    tools: ["python", "postgresql", "mysql", "git", "github", "docker"],
    instructorSlug: "emma-wilson",
    requirements: [
      "No prior programming experience required",
      "A computer capable of running Python 3",
      "Willingness to commit 8-10 hours per week",
    ],
    whoIsThisFor: [
      "Complete beginners who want a strong foundation in programming",
      "Analysts and researchers who want to automate their work with Python",
      "Developers preparing for data or backend-focused roles",
    ],
    certificateBlurb:
      "Complete all six projects and the capstone to earn your Danza Academy Python Programming Mastery certificate.",
    reviews: [
      {
        name: "Hana Suzuki",
        role: "Business analyst",
        rating: 5,
        text: "The Pandas and visualization weeks completely changed how I work with data at my job.",
      },
      {
        name: "Marcus Webb",
        role: "Career switcher",
        rating: 5,
        text: "Started with zero coding background and finished with a working ML project. Incredible pace and clarity.",
      },
      {
        name: "Ines Duarte",
        role: "QA engineer",
        rating: 4,
        text: "Comprehensive and well structured. The Django section could be a bit longer, but overall excellent.",
      },
      {
        name: "Caleb Wright",
        role: "Student",
        rating: 5,
        text: "Emma is a fantastic instructor — clear explanations and genuinely interesting real-world projects.",
      },
    ],
    faq: [
      {
        question: "Is this course suitable for complete beginners?",
        answer: "Yes, it starts from absolute basics and builds up to advanced topics.",
      },
      {
        question: "Do I need a background in math for the machine learning week?",
        answer:
          "No advanced math is required — the focus is on practical application using scikit-learn.",
      },
      {
        question: "Django or Flask — which will I learn?",
        answer:
          "The course focuses on Django for the main project, with Flask covered as a lighter alternative.",
      },
      {
        question: "How long do I have access to the course?",
        answer: "Lifetime access, including all future updates.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design From Scratch",
    shortTitle: "UI/UX Design",
    category: "Design",
    tags: ["Product Design"],
    tagline:
      "Learn to research, design and prototype interfaces people love to use.",
    level: "Beginner",
    duration: "8 Weeks",
    durationWeeks: 8,
    lessons: 32,
    projectsCount: 5,
    students: 2900,
    price: 119,
    rating: 4.8,
    reviewsCount: 165,
    certificate: true,
    thumbnail: {
      icon: "figma",
      from: "#1a1230",
      to: "#3b1550",
      glow: "rgba(236,72,153,0.22)",
    },
    overview:
      "A complete introduction to product design — from user research and information architecture through visual design and prototyping in Figma. You'll build a design system, redesign a real mobile app, and finish with a polished case study ready for your portfolio.",
    whatYouWillLearn: [
      "Apply design thinking to real product problems",
      "Conduct user research and build personas",
      "Structure products with information architecture and wireframes",
      "Apply visual design principles: typography, color, spacing",
      "Build and maintain a reusable design system in Figma",
      "Create high-fidelity, interactive prototypes",
      "Run usability tests and iterate on feedback",
      "Present a case study that gets you hired",
    ],
    skills: [
      "UX Research",
      "Wireframing",
      "Figma",
      "Design Systems",
      "Prototyping",
      "Usability Testing",
    ],
    curriculum: [
      {
        week: 1,
        title: "Design Thinking & UX Foundations",
        lessons: 4,
        hours: 5,
        topics: [
          "The design thinking process",
          "UX vs UI vs product design",
          "Auditing existing products",
          "Setting up Figma",
        ],
      },
      {
        week: 2,
        title: "User Research & Personas",
        lessons: 4,
        hours: 5,
        topics: [
          "Planning and running user interviews",
          "Synthesizing research into insights",
          "Building personas and journey maps",
          "Project kickoff: Mobile App Redesign",
        ],
      },
      {
        week: 3,
        title: "Information Architecture & Wireframing",
        lessons: 4,
        hours: 6,
        topics: [
          "Sitemaps and user flows",
          "Low-fidelity wireframing",
          "Card sorting basics",
          "Structuring navigation",
        ],
      },
      {
        week: 4,
        title: "Visual Design Principles & Typography",
        lessons: 4,
        hours: 5,
        topics: [
          "Layout, grid and spacing systems",
          "Typography pairing and hierarchy",
          "Color theory and accessible contrast",
          "Building a visual style guide",
        ],
      },
      {
        week: 5,
        title: "Design Systems in Figma",
        lessons: 4,
        hours: 6,
        topics: [
          "Components, variants and auto layout",
          "Design tokens and styles",
          "Building a reusable component library",
          "Project: Design System Library",
        ],
      },
      {
        week: 6,
        title: "Prototyping & Interaction Design",
        lessons: 4,
        hours: 6,
        topics: [
          "High-fidelity prototyping in Figma",
          "Micro-interactions and motion",
          "Responsive design for mobile and web",
          "Project: E-Commerce Website UX",
        ],
      },
      {
        week: 7,
        title: "Usability Testing & Iteration",
        lessons: 4,
        hours: 5,
        topics: [
          "Planning usability test sessions",
          "Moderated vs unmoderated testing",
          "Turning feedback into design iterations",
          "Project: SaaS Dashboard UI",
        ],
      },
      {
        week: 8,
        title: "Portfolio & Final Case Study",
        lessons: 4,
        hours: 6,
        topics: [
          "Structuring a compelling case study",
          "Presenting your process, not just visuals",
          "Building your design portfolio",
          "Final Project: End-to-End Case Study",
        ],
      },
    ],
    projects: [
      {
        label: "Project 01",
        title: "Mobile App Redesign",
        description: "A full research-driven redesign of an existing mobile app experience.",
      },
      {
        label: "Project 02",
        title: "Design System Library",
        description: "A reusable component library with tokens, variants and documentation.",
      },
      {
        label: "Project 03",
        title: "E-Commerce Website UX",
        description: "An end-to-end shopping experience from browsing to checkout.",
      },
      {
        label: "Project 04",
        title: "SaaS Dashboard UI",
        description: "A data-dense dashboard interface designed for clarity and usability.",
      },
      {
        label: "Final Project",
        title: "End-to-End Case Study",
        description: "A polished, presentation-ready case study covering your full design process.",
      },
    ],
    tools: ["figma", "git", "github"],
    instructorSlug: "sarah-johnson",
    requirements: [
      "No prior design experience required",
      "A computer that can run Figma (free plan is sufficient)",
      "Curiosity about how products are designed",
    ],
    whoIsThisFor: [
      "Complete beginners exploring a career in product design",
      "Developers who want to design their own interfaces well",
      "Career switchers building a design portfolio from scratch",
    ],
    certificateBlurb:
      "Complete all five projects and your final case study to earn your Danza Academy UI/UX Design certificate.",
    reviews: [
      {
        name: "Rosa Jimenez",
        role: "Aspiring product designer",
        rating: 5,
        text: "Sarah breaks down real design decisions in a way tutorials never do. My portfolio finally looks professional.",
      },
      {
        name: "Kenji Watanabe",
        role: "Frontend developer",
        rating: 5,
        text: "As a developer, this course gave me the design vocabulary and judgment I was missing.",
      },
      {
        name: "Fatima Al-Sayed",
        role: "Marketing professional",
        rating: 4,
        text: "Great structure, especially the usability testing week. Wish there was more on design ops.",
      },
    ],
    faq: [
      {
        question: "Do I need to know how to draw or use design software already?",
        answer: "No prior experience is required — Figma is taught from the ground up.",
      },
      {
        question: "Will I have a portfolio by the end?",
        answer:
          "Yes, you'll finish with five complete projects and a presentation-ready case study.",
      },
      {
        question: "Is this course focused on UX or UI?",
        answer:
          "Both — you'll learn research and structure (UX) as well as visual craft and prototyping (UI).",
      },
      {
        question: "Can I use a Mac or Windows machine?",
        answer: "Yes, Figma works identically on both, plus in the browser.",
      },
    ],
  },
  {
    slug: "devops-engineering",
    title: "DevOps Engineering with Docker & Kubernetes",
    shortTitle: "DevOps Engineering",
    category: "Cloud",
    tags: ["Cloud & Infrastructure"],
    tagline:
      "Learn to containerize, orchestrate and ship applications like a production DevOps engineer.",
    level: "Intermediate",
    duration: "12 Weeks",
    durationWeeks: 12,
    lessons: 42,
    projectsCount: 6,
    students: 2600,
    price: 149,
    rating: 4.8,
    reviewsCount: 149,
    certificate: true,
    thumbnail: {
      icon: "docker",
      secondaryIcon: "kubernetes",
      from: "#0a1929",
      to: "#0c2b45",
      glow: "rgba(56,189,248,0.3)",
    },
    overview:
      "Learn the full DevOps toolchain used by modern engineering teams — Docker, Kubernetes, CI/CD, infrastructure as code and observability. You'll containerize real applications, deploy them to a Kubernetes cluster, and build a complete production deployment pipeline as your capstone.",
    whatYouWillLearn: [
      "Containerize applications with Docker and Docker Compose",
      "Deploy and manage workloads on Kubernetes",
      "Configure Kubernetes networking, storage and scaling",
      "Package applications with Helm",
      "Build CI/CD pipelines with GitHub Actions",
      "Provision infrastructure as code with Terraform",
      "Set up monitoring, logging and alerting",
      "Manage secrets and secure production deployments",
    ],
    skills: [
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Terraform",
      "Helm",
      "Linux",
      "Monitoring",
      "GitHub Actions",
    ],
    curriculum: [
      {
        week: 1,
        title: "DevOps Foundations & Linux",
        lessons: 3,
        hours: 5,
        topics: [
          "DevOps culture and workflows",
          "Linux fundamentals for engineers",
          "Shell scripting basics",
        ],
      },
      {
        week: 2,
        title: "Git, CI/CD Fundamentals",
        lessons: 4,
        hours: 6,
        topics: [
          "Git workflows for teams",
          "What CI/CD actually solves",
          "Automating builds and tests",
          "Introduction to GitHub Actions",
        ],
      },
      {
        week: 3,
        title: "Docker Deep Dive",
        lessons: 4,
        hours: 7,
        topics: [
          "Images, containers and layers",
          "Writing efficient Dockerfiles",
          "Volumes and networking",
          "Project: Containerized Microservices App",
        ],
      },
      {
        week: 4,
        title: "Docker Compose & Multi-Container Apps",
        lessons: 3,
        hours: 6,
        topics: [
          "Composing multi-service applications",
          "Local development workflows",
          "Environment configuration",
        ],
      },
      {
        week: 5,
        title: "Kubernetes Fundamentals",
        lessons: 4,
        hours: 7,
        topics: [
          "Pods, deployments and services",
          "kubectl and cluster basics",
          "Scaling and self-healing",
          "Project: Kubernetes Cluster Deployment",
        ],
      },
      {
        week: 6,
        title: "Kubernetes Networking & Storage",
        lessons: 3,
        hours: 6,
        topics: [
          "Services, ingress and DNS",
          "Persistent volumes and claims",
          "ConfigMaps and secrets",
        ],
      },
      {
        week: 7,
        title: "Helm & Package Management",
        lessons: 3,
        hours: 5,
        topics: [
          "Helm charts and templating",
          "Managing releases across environments",
          "Publishing and versioning charts",
        ],
      },
      {
        week: 8,
        title: "CI/CD Pipelines with GitHub Actions",
        lessons: 4,
        hours: 6,
        topics: [
          "Building multi-stage pipelines",
          "Automated testing and deployment gates",
          "Project: CI/CD Pipeline Automation",
        ],
      },
      {
        week: 9,
        title: "Infrastructure as Code",
        lessons: 4,
        hours: 7,
        topics: [
          "Terraform fundamentals",
          "Provisioning cloud infrastructure",
          "State management and modules",
          "Project: Infrastructure as Code Setup",
        ],
      },
      {
        week: 10,
        title: "Monitoring & Logging",
        lessons: 3,
        hours: 5,
        topics: [
          "Metrics, logs and traces",
          "Setting up dashboards and alerts",
          "Project: Monitoring & Alerting Stack",
        ],
      },
      {
        week: 11,
        title: "Security & Secrets Management",
        lessons: 3,
        hours: 5,
        topics: [
          "Secrets management best practices",
          "Container and cluster security",
          "Hardening production deployments",
        ],
      },
      {
        week: 12,
        title: "Capstone: Production Deployment Pipeline",
        lessons: 4,
        hours: 8,
        topics: [
          "Designing an end-to-end deployment pipeline",
          "Bringing containers, CI/CD and IaC together",
          "Final review and certification",
        ],
      },
    ],
    projects: [
      {
        label: "Project 01",
        title: "Containerized Microservices App",
        description: "A multi-service application fully containerized with Docker.",
      },
      {
        label: "Project 02",
        title: "Kubernetes Cluster Deployment",
        description: "A deployed, scalable application running on a Kubernetes cluster.",
      },
      {
        label: "Project 03",
        title: "CI/CD Pipeline Automation",
        description: "An automated build, test and deploy pipeline using GitHub Actions.",
      },
      {
        label: "Project 04",
        title: "Infrastructure as Code Setup",
        description: "Cloud infrastructure provisioned and versioned with Terraform.",
      },
      {
        label: "Project 05",
        title: "Monitoring & Alerting Stack",
        description: "A observability stack with dashboards, logs and alerting rules.",
      },
      {
        label: "Final Project",
        title: "Full Production Deployment Pipeline",
        description: "A complete pipeline combining containers, orchestration, IaC and monitoring.",
      },
    ],
    tools: ["docker", "kubernetes", "git", "github", "postgresql"],
    instructorSlug: "michael-lee",
    requirements: [
      "Comfortable with the command line",
      "Basic understanding of web application architecture",
      "A computer capable of running Docker Desktop",
    ],
    whoIsThisFor: [
      "Backend developers moving toward infrastructure and platform roles",
      "System administrators transitioning into DevOps",
      "Engineers preparing for DevOps or SRE interviews",
    ],
    certificateBlurb:
      "Complete all six projects and the capstone pipeline to earn your Danza Academy DevOps Engineering certificate.",
    reviews: [
      {
        name: "Oliver Grant",
        role: "Systems administrator",
        rating: 5,
        text: "Michael runs this exactly like a real production environment. The Kubernetes weeks are outstanding.",
      },
      {
        name: "Chidi Eze",
        role: "Backend engineer",
        rating: 4,
        text: "Dense material but incredibly practical. The Terraform section alone justified the price.",
      },
      {
        name: "Yuki Tanaka",
        role: "Platform engineer",
        rating: 5,
        text: "Best DevOps course I've taken. The capstone pipeline is genuinely portfolio-worthy.",
      },
    ],
    faq: [
      {
        question: "Do I need cloud experience before starting?",
        answer:
          "No, but comfort with the command line and basic web architecture will help you move faster.",
      },
      {
        question: "Which cloud provider does this course use?",
        answer:
          "Concepts are cloud-agnostic and taught with provider-agnostic Terraform patterns you can apply anywhere.",
      },
      {
        question: "Is Kubernetes covered in depth?",
        answer:
          "Yes, weeks 5-6 are dedicated entirely to Kubernetes fundamentals, networking and storage.",
      },
      {
        question: "Will I get hands-on practice, not just theory?",
        answer:
          "Yes, six full projects and a capstone pipeline make up the majority of the course.",
      },
    ],
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export const categories: { label: CourseCategory | "All"; icon: string }[] = [
  { label: "All", icon: "Layers" },
  { label: "Development", icon: "Code2" },
  { label: "Design", icon: "Palette" },
  { label: "AI", icon: "Brain" },
  { label: "Cloud", icon: "Cloud" },
  { label: "Mobile", icon: "Smartphone" },
  { label: "Career", icon: "Rocket" },
];
