import { Skill } from "@/types";

export const skills: Skill[] = [
  // Primary Stack
  { name: "TypeScript", icon: "SiTypescript", level: "primary" },
  { name: "Next.js", icon: "SiNextdotjs", level: "primary" },
  { name: "NestJS", icon: "FiServer", level: "primary" },
  { name: "Node.js", icon: "SiNodedotjs", level: "primary" },
  { name: "PHP", icon: "SiPhp", level: "primary" },
  { name: "PostgreSQL", icon: "SiPostgresql", level: "primary" },
  { name: "MySQL", icon: "SiMysql", level: "primary" },
  { name: "SQL Server", icon: "FiDatabase", level: "primary" },
  { name: "REST API", icon: "SiPostman", level: "primary" },
  { name: "Linux VPS", icon: "SiLinux", level: "primary" },

  // Proficient
  { name: "React.js", icon: "SiReact", level: "proficient" },
  { name: "Angular", icon: "FiLayers", level: "proficient" },
  { name: "Laravel", icon: "SiLaravel", level: "proficient" },
  { name: "CodeIgniter", icon: "FiCode", level: "proficient" },
  { name: "Express.js", icon: "SiExpress", level: "proficient" },
  { name: "JavaScript", icon: "SiJavascript", level: "proficient" },
  { name: "Tailwind CSS", icon: "SiTailwindcss", level: "proficient" },
  { name: "Prisma", icon: "FiDatabase", level: "proficient" },
  { name: "Keycloak", icon: "FiShield", level: "proficient" },
  { name: "LDAP", icon: "FiShield", level: "proficient" },
  { name: "Socket.io", icon: "FiZap", level: "proficient" },
  { name: "WhatsApp API", icon: "SiWhatsapp", level: "proficient" },
  { name: "Git", icon: "SiGit", level: "proficient" },
  { name: "Kotlin", icon: "SiKotlin", level: "proficient" },
  { name: "Python", icon: "SiPython", level: "proficient" },

  // Exploring
  { name: "Go", icon: "SiGo", level: "exploring" },
  { name: "Flutter", icon: "SiFlutter", level: "exploring" },
  { name: "TensorFlow", icon: "SiTensorflow", level: "exploring" },
];

export const skillTiers = [
  { key: "primary", label: "Primary Stack", description: "The tools I rely on and use daily for production systems." },
  { key: "proficient", label: "Proficient", description: "Technologies I'm comfortable with and have used in various projects." },
  { key: "exploring", label: "Exploring", description: "New technologies I'm currently learning and excited about." },
] as const;
