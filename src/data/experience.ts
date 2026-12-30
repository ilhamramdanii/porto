import { Experience, Education, Certification, Organization } from "@/types";

export const experiences: Experience[] = [
  {
    company: "NUXA Tech (Placed at PT. GMF AeroAsia)",
    role: "Fullstack Engineer",
    period: "May 2026 – Present",
    description:
      "Placed as a Fullstack Engineer at PT. GMF AeroAsia in Tangerang, Indonesia, building, optimizing, securing, and maintaining enterprise aviation systems across Next.js, NestJS, Angular, Vue, Laravel, and CodeIgniter stacks.",
    highlights: [
      "Application Performance Optimization: Improved the office letter automation application by cutting load times from 1–3 minutes (9-minute peak) to under 1 minute through database query optimization, asynchronous PDF processing, and improved data loading mechanisms.",
      "System Development & Revitalization: Reactivated an inactive contract management application and followed up with a full rebuild driven by user requirements and business process changes, delivering 9 core modules with contract expiry reminders, automated notifications, LDAP authentication, and role- and unit-based access control.",
      "Enterprise Application Development: Developed and maintained multiple application modules including Cabin Performance/CHI, document management, dispositions, document approvals, and user identity integration via SOE and Keycloak.",
      "Application Security: Remediated 14 security findings (3 Critical, 4 High, 5 Medium, and 2 Low) across 4 enterprise applications through centralized JWT authentication, access control, file validation, SQL Injection prevention, and application hardening.",
      "Testing & Technical Documentation: Implemented automated testing with PHPUnit (20 test cases and 64 assertions) and authored technical documentation to support development, migration, and ongoing system maintenance.",
    ],
    techStack: [
      "Next.js",
      "NestJS",
      "PHP",
      "Laravel 5.8",
      "CodeIgniter 3",
      "Angular",
      "TypeScript",
      "Node.js",
      "Vue 2.6",
      "PostgreSQL",
      "SQL Server",
      "Tailwind CSS",
      "LDAP",
      "Keycloak",
    ],
    type: "work",
  },
  {
    company: "PT. Duta Graha Afiah (RS Ummi Bogor)",
    role: "Fullstack Developer",
    period: "Oct 2025 – Apr 2026",
    description:
      "Digitized core hospital administrative workflows in Bogor, Indonesia by building and deploying 6 internal systems end-to-end on a Linux VPS, collaborating directly with hospital units from requirements gathering and PDR documentation through UAT and release demos.",
    highlights: [
      "Hospital Operational Digitization: Transformed paper-based workflows into 6 internal applications covering patient meal requests, document management, meetings, room availability, patient safety incident reporting (IKP), and risk & OHS (K3) management, delivered end-to-end to Linux VPS production.",
      "Administration & Document Approval Automation: Improved document efficiency with 27 automated PDF templates and multi-level approval workflows, automated PDF generation, a real-time TypeScript WhatsApp notification microservice, and HR data integration via SSO.",
      "Operational-Driven Implementation: Aligned systems with each hospital unit's actual workflows through direct collaboration covering requirements gathering, business process analysis, PDR documentation, UAT testing, and application demos.",
    ],
    techStack: [
      "Angular 15/17/20",
      "NestJS 10",
      "TypeScript",
      "Laravel 5.8/6/7",
      "CodeIgniter 3",
      "Vue 2.6",
      "PHP",
      "Node.js",
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "Prisma",
      "NgRx",
      "Tailwind CSS",
      "Keycloak",
      "LDAP",
      "pdfjs-dist",
      "mPDF",
      "GhostScript/pdftk",
      "PHPUnit",
      "OWASP/CSP/Helmet",
    ],
    type: "internship",
  },
  {
    company: "PT. Bio Farma (Persero)",
    role: "Back-end Engineer",
    period: "Oct 2024 – Dec 2024",
    description:
      "Built modular REST API services within the engineering team at Indonesia's state-owned pharmaceutical company in Bandung to support reliable data exchange between internal enterprise applications.",
    highlights: [
      "API Integration Service Development: Designed and implemented modular REST API services using Node.js and Express.js with a structured, maintainable architecture to bridge internal enterprise applications.",
    ],
    techStack: ["Node.js", "Express.js", "REST API"],
    type: "internship",
  },
  {
    company: "Universitas Widyatama",
    role: "Project Assistant & Lecturer Collaborator",
    period: "Sep 2021 – Aug 2025",
    description:
      "Collaborated with faculty members in Bandung on community service and applied software projects spanning school digitization, business applications, and technology adoption.",
    highlights: [
      "School Information & Learning Digitization: Built a school profile website and e-learning system for SDN 162 Warung Jambu Bandung under a community service program to support digital information delivery and learning.",
      "Business Application Development: Collaborated with supervising lecturers to build a reseller application for Momono Cake (Garut) supporting sales network management and expansion.",
      "Technology Education & Adoption: Helped students and teachers adopt the platform through direct socialization and hands-on onboarding at SDN 162 Warung Jambu.",
    ],
    techStack: ["Web Development", "E-Learning", "Community Service", "Stakeholder Onboarding"],
    type: "organization",
  },
  {
    company: "Siratsemesta",
    role: "Co-Founder & Chief Operating Officer",
    period: "Jan 2022 – Aug 2022",
    description:
      "Co-founded a mental health tech startup in Bandung from the ground up, leading business strategy, market research, product direction, and investor pitching.",
    highlights: [
      "Designed business strategy, market research, product development direction, and investor pitch materials from scratch for a mental health tech startup.",
      "Led the startup to Top 200 out of 18,000+ participants at Indonesia Digital Tribe 2022 and secured early investor commitment.",
    ],
    techStack: ["Business Strategy", "Market Research", "Product Direction"],
    type: "freelance",
  },
];

export const education: Education[] = [
  {
    institution: "Universitas Widyatama",
    degree: "S.Kom.",
    field: "Teknik Informatika",
    period: "Sep 2021 – Aug 2025",
    gpa: "3.52 / 4.00",
    status: "graduated",
  },
  {
    institution: "Bangkit Academy",
    degree: "Mobile Development (Android)",
    field: "Google, GoTo, Traveloka",
    period: "Feb 2024 – Jun 2024",
    status: "graduated",
  },
];

export const certifications: Certification[] = [
  {
    title: "Junior Web Programming",
    issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
    year: "2025",
  },
  {
    title: "Mobile Development — Android",
    issuer: "Bangkit Academy by Google, GoTo, Traveloka",
    year: "2024",
  },
  {
    title: "Programming Essentials in C",
    issuer: "Cisco Networking Academy",
    year: "2023",
  },
  {
    title: "Top 200 of 18,000+ — Indonesia Digital Tribe",
    issuer: "National startup competition, mental health category",
    year: "2022",
  },
];

export const organizations: Organization[] = [
  {
    name: "Google Developer Student Club (GDSC) — Universitas Widyatama",
    role: "Activity Secretary",
    period: "Sep 2023 – Jul 2024",
    description: "Managed event operations and partner coordination for tech community programs.",
    highlights: [
      "Planned and executed 50+ tech events (TechTalk, workshops, hackathons) with 10+ industry and community partners",
      "Increased TechTalk attendance by 20% compared to the previous period through partner acquisition and community promotion",
      "Contributed to ranking GDSC Widyatama as the 2nd most active and 3rd highest-impact chapter in Indonesia out of 86 chapters",
    ],
  },
  {
    name: "Informatics Engineering Student Association — Widyatama University",
    role: "Public Relations",
    period: "Nov 2021 – Aug 2022",
    description: "Membangun hubungan eksternal dan keterlibatan mahasiswa.",
    highlights: [
      "Menginisiasi kolaborasi lintas komunitas yang meningkatkan engagement mahasiswa sebesar 30%",
      "Memimpin penyusunan proposal dan rencana presentasi untuk event Techno 2022",
    ],
  },
  {
    name: "Saka SBH National — Jakarta, Indonesia",
    role: "Event Organizer",
    period: "May 2021 – Jan 2022",
    description: "Mengorganisir event kesehatan berskala nasional.",
    highlights: [
      "Memimpin event Sharing United More Information dan SBH Leadership Training di BBPK Ciloto",
      "Berkolaborasi dengan Kementerian Kesehatan RI dalam edukasi teknologi kesehatan",
      "Berhasil mereduksi biaya logistik sebesar 30% dari estimasi awal",
    ],
  },
];
