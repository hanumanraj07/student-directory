import type { Department, Specialization } from "@/lib/types";

export const departments: Department[] = [
  {
    slug: "computer-science",
    name: "Computer Science",
    code: "CS",
    description:
      "Software engineering, artificial intelligence, algorithms, and systems infrastructure.",
    enrolledCount: 320,
    chair: "Dr. Samuel Okafor",
    building: "Turing Hall",
    icon: "terminal",
    badgeTone: "brand",
  },
  {
    slug: "design",
    name: "Design",
    code: "DES",
    description:
      "User experience research, visual communication, interaction design, and product prototyping.",
    enrolledCount: 185,
    chair: "Prof. Aiko Tanaka",
    building: "Bauhaus Studios",
    icon: "pen",
    badgeTone: "neutral",
  },
  {
    slug: "business",
    name: "Business",
    code: "BUS",
    description:
      "Strategic management, financial technology, international entrepreneurship, and analytics.",
    enrolledCount: 240,
    chair: "Dr. Rachel Adeyemi",
    building: "Commerce Centre",
    icon: "trending",
    badgeTone: "neutral",
  },
];

export const specializations: Specialization[] = [
  {
    slug: "artificial-intelligence",
    departmentSlug: "computer-science",
    name: "Artificial Intelligence",
    code: "CS-SPEC-01",
    description:
      "Machine learning, natural language processing, and responsible AI system design.",
    academicLead: "Dr. Hannah Reyes",
    coreLab: "Lovelace Lab 210",
    curriculumCycle: "2024–2025",
  },
  {
    slug: "systems-infrastructure",
    departmentSlug: "computer-science",
    name: "Systems & Infrastructure",
    code: "CS-SPEC-02",
    description:
      "Operating systems, cloud platforms, networking, and site reliability engineering.",
    academicLead: "Prof. Daniel Kim",
    coreLab: "Hopper Hall 115",
    curriculumCycle: "2024–2025",
  },
  {
    slug: "algorithms-theory",
    departmentSlug: "computer-science",
    name: "Algorithms & Theory",
    code: "CS-SPEC-03",
    description:
      "Algorithm design, computational complexity, and formal verification methods.",
    academicLead: "Dr. Miriam Cole",
    coreLab: "Knuth Seminar Room 302",
    curriculumCycle: "2024–2025",
  },
  {
    slug: "web-development",
    departmentSlug: "computer-science",
    name: "Web Development",
    code: "CS-SPEC-04",
    description:
      "Focusing on modern frontend architectures, full-stack frameworks, reactive interfaces, and distributed web APIs.",
    academicLead: "Prof. Elena Vance",
    coreLab: "Turing Hall 408",
    curriculumCycle: "2024–2025 Revised",
  },
  {
    slug: "ux-research",
    departmentSlug: "design",
    name: "UX Research",
    code: "DES-SPEC-01",
    description:
      "Qualitative and quantitative methods for understanding people and how they use products.",
    academicLead: "Dr. Nadia Petrova",
    coreLab: "Studio B 204",
    curriculumCycle: "2024–2025",
  },
  {
    slug: "visual-communication",
    departmentSlug: "design",
    name: "Visual Communication",
    code: "DES-SPEC-02",
    description:
      "Typography, editorial layout, brand identity systems, and visual storytelling.",
    academicLead: "Prof. Julien Moreau",
    coreLab: "Studio A 110",
    curriculumCycle: "2024–2025",
  },
  {
    slug: "interaction-design",
    departmentSlug: "design",
    name: "Interaction Design",
    code: "DES-SPEC-03",
    description:
      "Interaction patterns, motion, rapid prototyping, and accessible product design.",
    academicLead: "Prof. Aiko Tanaka",
    coreLab: "Prototyping Lab 3",
    curriculumCycle: "2024–2025 Revised",
  },
  {
    slug: "strategic-management",
    departmentSlug: "business",
    name: "Strategic Management",
    code: "BUS-SPEC-01",
    description:
      "Competitive strategy, organisational design, and scaling operations in growing companies.",
    academicLead: "Dr. Rachel Adeyemi",
    coreLab: "Commerce Centre 201",
    curriculumCycle: "2024–2025",
  },
  {
    slug: "financial-technology",
    departmentSlug: "business",
    name: "Financial Technology",
    code: "BUS-SPEC-02",
    description:
      "Digital payments, banking infrastructure, regulation, and fintech product strategy.",
    academicLead: "Prof. Victor Lindqvist",
    coreLab: "Trading Floor Lab",
    curriculumCycle: "2024–2025 Revised",
  },
  {
    slug: "international-entrepreneurship",
    departmentSlug: "business",
    name: "International Entrepreneurship",
    code: "BUS-SPEC-03",
    description:
      "Launching and growing ventures across markets, from validation to global expansion.",
    academicLead: "Dr. Leila Haddad",
    coreLab: "Venture Lab 12",
    curriculumCycle: "2024–2025",
  },
];
