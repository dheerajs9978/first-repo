// Developer Portfolio Content Data
// Feel free to update or use this data structured in other frameworks

export const meta = {
  name: "Alex",
  logo: "alex.dev",
  tagline: "available for work · 2026",
  headline: ["Software engineer", "who ships things."],
  bio: "I build fast, accessible web applications with React, TypeScript, and Node.js. Focused on clean architecture, developer experience, and products people love.",
  email: "alex@example.com",
  github: "alexdev",
  linkedin: "in/alexdev",
  twitter: "alexbuilds",
};

export const skills = [
  { name: "React",         type: "Frontend"  },
  { name: "TypeScript",    type: "Language"  },
  { name: "Node.js",       type: "Backend"   },
  { name: "PostgreSQL",    type: "Database"  },
  { name: "Framer Motion", type: "Animation" },
  { name: "Docker",        type: "DevOps"    },
];

export const projects = [
  {
    title: "Cascade — Real-time Dashboard",
    description: "Live ops monitoring dashboard handling 50k+ events/min. Built with React, WebSockets, and Recharts. Cut incident response time by 40%.",
    tags: ["React", "TypeScript", "WebSocket", "Recharts"],
    link: "https://github.com/alexdev/cascade",
  },
  {
    title: "Folio — Portfolio Builder",
    description: "A no-code tool for engineers to publish beautiful portfolios in minutes. 3,000+ active users, fully open-source.",
    tags: ["Next.js", "Prisma", "Vercel"],
    link: "https://github.com/alexdev/folio",
  },
  {
    title: "Relay — Async Communication",
    description: "Slack meets Notion — async standup threads with rich embeds and AI-generated summaries. Acquired in 2024.",
    tags: ["Node.js", "React", "OpenAI", "Redis"],
    link: "https://github.com/alexdev/relay",
  },
];

export const experience = [
  {
    period: "2023 – now",
    role: "Senior Frontend Engineer",
    company: "Vercel · Remote",
    detail: "Leading the DX team. Rebuilt the project dashboard, improving p95 load times by 3×. Mentoring 4 junior engineers.",
  },
  {
    period: "2021 – 2023",
    role: "Full-stack Engineer",
    company: "Linear · San Francisco",
    detail: "Shipped the GitHub sync feature used by 80% of Linear's paid base. Owned the notifications pipeline.",
  },
  {
    period: "2019 – 2021",
    role: "Software Engineer",
    company: "Shopify · Ottawa",
    detail: "Built merchant analytics tools in React and Ruby on Rails. Reduced checkout abandonment by 12% through A/B testing.",
  },
];
