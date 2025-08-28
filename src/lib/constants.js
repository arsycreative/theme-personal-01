export const PERSONAL_INFO = {
  name: "John Doe",
  title: "Full Stack Developer",
  subtitle: "Creating Digital Excellence",
  description:
    "Passionate developer with expertise in modern web technologies, crafting exceptional digital experiences that bridge creativity and functionality.",
  email: "john.doe@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  avatar:
    "https://images.unsplash.com/photo-1740906010826-11d5add5c6f8?q=80&w=1336&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  resume: "/resume.pdf",
};

export const SKILLS = [
  { name: "React", level: 95, category: "Frontend" },
  { name: "Next.js", level: 90, category: "Frontend" },
  { name: "JavaScript", level: 95, category: "Language" },
  { name: "Node.js", level: 85, category: "Backend" },
  { name: "TypeScript", level: 80, category: "Language" },
  { name: "MongoDB", level: 75, category: "Database" },
  { name: "PostgreSQL", level: 80, category: "Database" },
  { name: "AWS", level: 70, category: "Cloud" },
  { name: "Docker", level: 75, category: "DevOps" },
  { name: "GraphQL", level: 70, category: "API" },
];

export const EXPERIENCES = [
  {
    title: "Senior Full Stack Developer",
    company: "TechCorp Inc.",
    period: "2022 - Present",
    description:
      "Leading development of scalable web applications using React, Next.js, and Node.js. Mentoring junior developers and architecting complex systems.",
    achievements: [
      "Increased application performance by 40%",
      "Led team of 5 developers",
      "Architected microservices infrastructure",
    ],
  },
  {
    title: "Frontend Developer",
    company: "StartupXYZ",
    period: "2020 - 2022",
    description:
      "Developed responsive web applications and mobile-first designs. Collaborated with UX team to implement pixel-perfect interfaces.",
    achievements: [
      "Delivered 15+ projects on time",
      "Improved user engagement by 60%",
      "Implemented modern CI/CD pipeline",
    ],
  },
  {
    title: "Junior Web Developer",
    company: "Digital Agency",
    period: "2018 - 2020",
    description:
      "Worked on various client projects ranging from corporate websites to e-commerce platforms. Gained experience in multiple programming languages and frameworks.",
    achievements: [
      "Completed 30+ client projects",
      "Mastered responsive design principles",
      "Contributed to open-source projects",
    ],
  },
];

export const PROJECTS = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce solution with advanced features including real-time inventory management, payment processing, and analytics dashboard",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
    github: "https://github.com",
    demo: "https://demo.com",
    featured: true,
    stars: 312,
    forks: 67,
    category: "Web App",
  },
  {
    title: "Task Management App",
    description:
      "Collaborative productivity tool with real-time updates, team collaboration features, and advanced project tracking capabilities",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    tags: ["Next.js", "PostgreSQL", "Socket.io", "Redux", "Tailwind"],
    github: "https://github.com",
    demo: "https://demo.com",
    featured: true,
    stars: 278,
    forks: 54,
    category: "Web App",
  },
];
