import type { PortfolioContent } from "@/types/portfolio";

// Edit this object to update the portfolio, then redeploy. Images live in public/projects.
export const portfolioContent: PortfolioContent = {
  profile: {
    firstName: "Amir.H",
    lastName: "Attarnia",
    role: "Full Stack Developer",
    description:
      "I build full stack web applications, including team tools, e-commerce experiences, and online marketplaces. My work spans responsive interfaces, backend services, and API integrations.",
    availability: "Available for new projects",
    email: "amirattarnia7@gmail.com",
    portrait: { src: "/img/face.webp", alt: "Amir.H Attarnia" },
    phone: "+989934904062",
    whatsapp: "+989934904062",
    siteUrl: "https://attarnia.com",
    seoTitle: "Amir.H Attarnia — Full Stack Developer",
    seoDescription:
      "Amirhossein (Amir.H) Attarnia is a full stack developer building Next.js, React and TypeScript web apps, e-commerce sites and online marketplaces.",
    alternateNames: ["Amirhossein Attarnia"],
    knowsAbout: [
      "Full stack web development",
      "Frontend development",
      "Backend development",
      "API integration",
      "Next.js",
      "React",
      "TypeScript",
      "E-commerce development",
      "Online marketplaces",
    ],
    seoKeywords: [
      "Amirhossein Attarnia",
      "Amir.H Attarnia",
      "full stack developer",
      "Next.js developer",
      "React developer",
      "TypeScript developer",
      "frontend developer",
      "backend developer",
      "e-commerce developer",
    ],
    socials: [
      { name: "GitHub", href: "https://github.com/amir-hossein13/" },
      { name: "LinkedIn", href: "https://www.linkedin.com/in/amirhossein-attarnia/" },
      { name: "Instagram", href: "https://www.instagram.com/aa_alfa13/" },
      { name: "X", href: "https://x.com/amirAttarnia" },
    ],
  },
  projects: [
    {
      id: "standup",
      title: "Standup.io",
      category: "Projects",
      tag: "Next.js · Tailwind · Prisma",
      preview: "dashboard",
      image: "/projects/standup.jpg",
      url: "https://standup-io.vercel.app/",
      published: true,
      description:
        "A team workspace for asynchronous stand-ups, progress updates, and AI-generated summaries. The dashboard brings team updates together so managers can review progress in one place.",
    },
    {
      id: "omdehforoosh",
      title: "Omdehforoosh",
      category: "Projects",
      tag: "Next.js · Tailwind · TypeScript",
      preview: "editorial",
      image: "/projects/omdehforoosh.png",
      url: "https://omdehforoosh.com/",
      published: true,
      description:
        "An e-commerce storefront for personal-care, beauty, and health products, with product browsing and online purchasing.",
    },
    {
      id: "hatef",
      title: "Hatef Tejarat",
      category: "Projects",
      tag: "Industrial commerce",
      preview: "editorial",
      image: "/projects/hatef.png",
      url: "https://hatef-project-v2.vercel.app/",
      published: true,
      description:
        "An industrial sourcing platform for metals and alloys. Visitors can browse product categories, review technical specifications, and request a quote.",
    },
    {
      id: "khoodro24",
      title: "Khoodro24",
      category: "Projects",
      tag: "Automotive marketplace",
      preview: "editorial",
      image: "/projects/khoodro24.png",
      url: "https://khoodro24.com/",
      published: true,
      description:
        "An automotive marketplace for browsing vehicle listings and exploring cars available for sale.",
    },
  ],
  experience: [
    {
      id: "webino",
      company: "Webino",
      role: "Frontend Developer",
      period: "Oct 2025 – Jan 2026",
      description: "",
      url: "https://www.webinoco.ir/",
      published: true,
    },
  ],
  services: [
    {
      id: "frontend",
      title: "FRONTEND DEVELOPMENT",
      description: "Responsive interfaces and thoughtful interactions for the web.",
      preview: "editorial",
    },
    {
      id: "backend",
      title: "BACKEND & APIs",
      description: "Application logic, databases, and the services that connect them.",
      preview: "dashboard",
    },
    {
      id: "full-stack",
      title: "FULL STACK APPLICATIONS",
      description: "Complete web experiences, from the interface to the backend.",
      preview: "mobile",
    },
    {
      id: "performance",
      title: "PERFORMANCE & POLISH",
      description: "Fast, accessible experiences with attention to the details.",
      preview: "wellness",
    },
  ],
};

// Keep this date in sync when changing content; used by the sitemap and structured data.
export const portfolioUpdatedAt = "2026-11-28T00:00:00.000Z";
