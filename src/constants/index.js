import {
  c,
  python,
  java,
  cpp,
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  git,
  edunet,
  weatherpedia,
  termpw,
  payloadmaster,
  threejs,
  mhft,
  sketcher,
  mathwork,
  CompileVortex,
  eduskill,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

export const services = [
  { title: "Full Stack Developer", icon: c },
  { title: "Frontend Specialist", icon: cpp },
  { title: "Backend Engineer", icon: python },
  { title: "UI/UX Enthusiast", icon: java },
];

export const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "React JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "Three JS", icon: threejs },
  { name: "git", icon: git },
];

export const experiences = [
  {
    title: "Junior Developer",
    company_name: "Tech Solutions Startup",
    icon: eduskill,
    iconBg: "#161329",
    date: "2022 - 2023",
    points: [
      "Assisted in the development of web applications using React and Node.js.",
      "Collaborated with the design team to implement responsive UI components.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "Creative Digital Agency",
    icon: mathwork,
    iconBg: "#161329",
    date: "2023 - 2024",
    points: [
      "Led the frontend development of various client websites using Next.js and Tailwind CSS.",
      "Optimized website performance and ensured cross-browser compatibility.",
      "Mentored junior developers and conducted code reviews.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "Freelance",
    icon: edunet,
    iconBg: "#161329",
    date: "2024 - Present",
    points: [
      "Developing comprehensive web solutions for various clients from scratch.",
      "Architecting robust backend services and RESTful APIs using Express and MongoDB.",
      "Delivering end-to-end full stack projects with seamless CI/CD pipelines.",
    ],
  },
];

export const projects = [
  {
    name: "E-Commerce Platform",
    description:
      "A fully functional e-commerce platform with product management, shopping cart, and payment integration.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
    ],
    image: weatherpedia,
    source_code_link: "https://github.com/ojedapedro/e-commerce",
  },
  {
    name: "Task Management App",
    description:
      "A productivity app for managing daily tasks and projects, featuring user authentication and real-time updates.",
    tags: [
      { name: "TypeScript", color: "blue-text-gradient" },
      { name: "Next.js", color: "green-text-gradient" },
      { name: "Prisma", color: "pink-text-gradient" },
    ],
    image: termpw,
    source_code_link: "https://github.com/ojedapedro/task-manager",
  },
  {
    name: "Real-Time Chat App",
    description:
      "A messaging application allowing users to communicate in real-time through private and group chats.",
    tags: [
      { name: "Socket.io", color: "blue-text-gradient" },
      { name: "Express", color: "green-text-gradient" },
      { name: "React", color: "pink-text-gradient" },
    ],
    image: mhft,
    source_code_link: "https://github.com/ojedapedro/chat-app",
  },
  {
    name: "Portfolio Website Builder",
    description:
      "A platform enabling developers to easily create and host their own customizable portfolio websites.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Tailwind", color: "green-text-gradient" },
      { name: "Firebase", color: "pink-text-gradient" },
    ],
    image: payloadmaster,
    source_code_link: "https://github.com/ojedapedro/portfolio-builder",
  },
  {
    name: "Weather Dashboard",
    description:
      "An intuitive dashboard providing real-time weather forecasts and historical data visualization.",
    tags: [
      { name: "JavaScript", color: "blue-text-gradient" },
      { name: "API", color: "green-text-gradient" },
      { name: "Charts.js", color: "pink-text-gradient" },
    ],
    image: CompileVortex,
    source_code_link: "https://github.com/ojedapedro/weather-dashboard",
  },
  {
    name: "Blog CMS",
    description:
      "A headless content management system for bloggers, supporting markdown authoring and instant publishing.",
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "MDX", color: "green-text-gradient" },
      { name: "Vercel", color: "pink-text-gradient" },
    ],
    image: sketcher,
    source_code_link: "https://github.com/ojedapedro/blog-cms",
  },
];
