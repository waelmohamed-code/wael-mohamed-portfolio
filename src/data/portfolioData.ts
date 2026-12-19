import type { ProjectItem } from '../utils/portfolio';

export const PROFILE = {
  fullName: 'Wael Mohamed Mahmoud Abdellatif',
  displayName: 'Wael Mohamed',
  headline: 'Software Tester | Manual & API Testing | Junior QA Engineer',
  location: 'Cairo, Egypt',
  targetRoles: 'Egypt or the Gulf · On-site or Remote',
  phone: '+201003465139',
  email: 'waelmohamed111www@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/wael-mohamed-ai',
  githubUrl: 'https://github.com/waelmohamed-code',
  heroImageUrl: '/src/assets/images/hero_qa_workspace_1797624031649.jpg',
  heroImageAlt: 'Clean minimalist software testing desk with a monitor showing structured test grid layouts',
  valueProposition:
    '2025 Computer Engineering graduate with a 6-month Software Testing Diploma at Instant Software Solutions (including 1 month of practical training). Experienced in manual test design, API testing with Postman, Jira defect lifecycle, and Selenium WebDriver basics, currently preparing for ISTQB CTFL.',
} as const;

export const KEY_FACTS = [
  { label: 'B.Sc. Graduation', value: '2025' },
  { label: 'Testing Diploma', value: '6 Months' },
  { label: 'E-Commerce Modules Tested', value: '8 Modules' },
  { label: 'ISTQB CTFL', value: 'In Preparation' },
] as const;

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  category: string;
  summary: string;
  highlights: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'xceed-csr',
    title: 'Customer Service Representative',
    organization: 'Xceed',
    location: 'Cairo, Egypt',
    period: 'December 2026 – Present',
    category: 'Work Experience',
    summary:
      'Arabic-language contact centre operations, resolving queries against service targets in high-volume queues.',
    highlights: [
      'Handle high-volume Arabic-language customer queues with accuracy and structured troubleshooting.',
      'Resolve user issues consistently against defined service targets and escalation standards.',
      'Document query patterns clearly to support smooth issue resolution and team handoffs.',
    ],
  },
  {
    id: 'instant-diploma',
    title: 'Software Testing Diploma',
    organization: 'Instant Software Solutions',
    location: 'Egypt',
    period: 'May 2026 – October 2026',
    category: 'Training & Practical Experience',
    summary:
      '6 months including 1-month hands-on practical training covering core manual testing, API testing, and defect lifecycle fundamentals.',
    highlights: [
      'Designed and executed STLC-aligned test cases and wrote reproducible defect reports.',
      'Practiced end-to-end defect lifecycle management in Jira.',
      'Performed API testing fundamentals with Postman and introductory automation with Selenium WebDriver.',
      'Studied SDLC and STLC theory applied to practical software quality scenarios.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'swag-labs-testing',
    title: 'Swag Labs E-Commerce Testing Project',
    year: '2026',
    category: 'qa-testing',
    categoryLabel: 'QA & Testing',
    roleOrNote: 'Manual Testing · saucedemo.com',
    summary:
      'Structured manual testing project on saucedemo.com covering end-to-end requirements analysis, test planning, traceability, and test case execution across 8 core e-commerce modules.',
    deliverables: [
      'Requirements Summary',
      'Test Plan',
      'Requirements Traceability Matrix (RTM)',
      'Test Scenarios',
      'Detailed Test Cases',
    ],
    modulesTested: [
      'Login',
      'Products',
      'Product Details',
      'Shopping Cart',
      'Checkout',
      'Order Overview',
      'Order Confirmation',
      'Logout',
    ],
    imageUrl: '/src/assets/images/project_swaglabs_testing_1797624032532.jpg',
    imageAlt: 'Laptop displaying clean e-commerce product card wireframes beside a grid notebook used for test planning',
    githubUrl: 'https://github.com/waelmohamed-code/swaglabs-ecommerce-testing-project',
  },
  {
    id: 'ai-iot-quality-monitoring',
    title: 'AI and IoT Production Line Quality Monitoring System',
    year: '2025',
    category: 'hardware-iot',
    categoryLabel: 'Hardware & IoT',
    roleOrNote: 'Graduation Project · Graded Excellent',
    summary:
      'Computer vision system for soft drink can quality monitoring on a production line, integrating hardware sensors, software processing, and connected web and mobile monitoring applications.',
    deliverables: [
      'Hardware, Software & App Integration',
      'System Test Cases',
      'Data Verification',
      'Technical Documentation',
      'Defect Flagging to Web & Mobile Apps',
    ],
    imageUrl: '/src/assets/images/project_iot_quality_line_1797624033523.jpg',
    imageAlt: 'Aluminum beverage cans passing beneath an optical computer vision quality inspection camera on a conveyor line',
  },
];

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'manual-testing',
    title: 'Manual Testing',
    description: 'Core quality assurance practices across test design, execution, and reporting.',
    skills: [
      'Test Case Design',
      'Test Execution',
      'Defect Identification & Reporting',
      'Regression Testing',
      'Test Documentation',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Industry-standard tools for defect tracking, API checks, version control, and basic automation.',
    skills: [
      'Jira (Bug Tracking)',
      'Postman (API Testing)',
      'Selenium WebDriver (Basics)',
      'Git (Basics)',
    ],
  },
  {
    id: 'methods',
    title: 'Methods',
    description: 'Structured software and testing lifecycle frameworks applied to functional validation.',
    skills: ['SDLC', 'STLC', 'Functional Testing'],
  },
  {
    id: 'programming-data',
    title: 'Programming & Data',
    description: 'Foundational scripting, database, and web technologies supporting QA investigation.',
    skills: [
      'Python (Basics)',
      'SQL & Database Concepts',
      'JavaScript',
      'HTML/CSS',
      'Bash (Basics)',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Sc. in Computers and Automatic Control Engineering',
  graduationYear: '2025',
  institution: 'Misr Higher Institute for Engineering and Technology',
  location: 'Mansoura, Egypt',
} as const;

export const CERTIFICATION = {
  name: 'ISTQB CTFL',
  fullTitle: 'Certified Tester Foundation Level',
  status: 'In preparation; exam not yet taken',
} as const;

export const LANGUAGES = [
  { name: 'Arabic', proficiency: 'Native' },
  { name: 'English', proficiency: 'Intermediate' },
] as const;
