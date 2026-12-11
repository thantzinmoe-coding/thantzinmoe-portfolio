export const profile = {
  name: 'Thant Zin Moe',
  shortName: 'TZM',
  role: 'Knowledge Engineering Undergraduate Student at UIT',
  photo: '/profile.jpg',
  status: 'Knowledge Engineering Undergraduate Student at UIT',
  headline: 'I design and ship production AI systems end-to-end.',
  subtext:
    'Knowledge Engineering undergraduate student at UIT focused on computer vision, LLM pipelines, and predictive ML systems — backed by full-stack APIs in Python, Java, TypeScript, and Docker.',
  email: 'thantzinmoe893@gmail.com',
  phone: '+959975161085',
  github: 'https://github.com/thantzinmoe-coding',
  linkedin: 'https://www.linkedin.com/in/thant-zin-moe-coding',
  resume: '/resume.pdf',
  location: 'Myanmar (UTC+6:30)',
  education: {
    degree: 'Bachelor of Computer Science (Knowledge Engineering)',
    institution: 'University of Information Technology (UIT)',
    expected: 'Expected Graduation: Nov 2027',
  },
  languages: ['English (Fluent)', 'Burmese (Native)'],
  learning:
    'Currently exploring: multimodal RAG, lightweight ONNX/edge inference, and agentic evaluation.',
  about: [
    'I am a Knowledge Engineering undergraduate student at the University of Information Technology (UIT) who enjoys taking models out of notebooks and shipping them inside reliable, user-facing products — from PyTorch/ONNX vision classifiers and bilingual LLM assistants to churn-prediction microservices.',
    'Across recent projects I have built FastAPI ML backends, multi-agent deliberation workflows, and full-stack web applications with PostgreSQL, MongoDB, MySQL, Redis, and Docker.',
  ],
};

export const nav = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Certificates', href: '/#certificates' },
  { label: 'Lab', href: '/#lab' },
  { label: 'Contact', href: '/#contact' },
];

export type ProjectRepo = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  title: string;
  role: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  demo?: string;
  repo: string;
  repos?: ProjectRepo[];
  caseStudy: string;
  diagramId: 'agroguard' | 'gym' | 'das';
  overview: string;
  highlights: { title: string; detail: string }[];
  metrics: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: 'agroguard',
    title: 'AgroGuard',
    role: 'AI Engineer · Team project',
    problem:
      'Smallholder farmers in Myanmar lack accessible, localized tools to diagnose crop diseases, track field vegetation health, and receive reliable farming guidance in Burmese and English.',
    solution:
      'Built a 5-group plant disease classification microservice (PyTorch MobileNetV3-Large / ONNX Runtime / YOLO over FastAPI), paired with bilingual EN/MY LLM farming chat with strict topic guardrails, satellite NDVI monitoring, and a multi-agent pre-harvest council.',
    result:
      'Classifies 86 plant classes across 25 ASEAN crops (with Not_A_Plant background rejection and photo-quality gating) while running lightweight ONNX inference in containerized production alongside PostGIS and MongoDB GridFS.',
    stack: ['Python', 'PyTorch / ONNX', 'FastAPI', 'React', 'PostgreSQL / PostGIS', 'MongoDB'],
    demo: 'https://agroguard-rna.pages.dev',
    repo: 'https://github.com/thantzinmoe-coding/AgroGuard',
    repos: [
      { label: 'AgroGuard Monorepo', url: 'https://github.com/thantzinmoe-coding/AgroGuard' },
    ],
    caseStudy: '/projects/agroguard',
    diagramId: 'agroguard',
    overview:
      'AgroGuard is a full-stack agricultural AI platform built for ASEAN and Myanmar farming workflows. It pairs a standalone computer-vision inference service (:8001) with a core FastAPI geospatial/LLM backend (:8000) and a React + Vite web client.',
    highlights: [
      {
        title: '5-Group Modular Plant Disease Classifier',
        detail:
          'Supports Grains/Legumes, Palms/Industrial Trees, Beverage/Root Crops, Orchard Fruits, and Vegetables across 86 classes (66 diseases/gradings, 15 healthy, 5 Not_A_Plant rejection classes). Loads YOLO, PyTorch MobileNetV3-Large locally, and ONNX Runtime in production containers.',
      },
      {
        title: 'Photo Quality Gate & Confidence-Calibrated Verdicts',
        detail:
          'Pre-screens uploaded leaf/fruit photos for blur, darkness, overexposure, or tiny resolution before inference, and maps raw classifier probabilities into calibrated English and Burmese guidance.',
      },
      {
        title: 'Bilingual AI Chat & Multi-Agent Pre-Harvest Council',
        detail:
          'Routes farming questions across multi-provider LLM adapters with Burmese/English system prompts and non-farming topic refusal guardrails, plus a specialized sub-agent council endpoint for pre-harvest risk deliberation.',
      },
      {
        title: 'Satellite NDVI & Geospatial Crop Intelligence',
        detail:
          'Combines PostgreSQL/PostGIS field boundaries, satellite NDVI vegetation monitoring, crop suitability recommendations, and MongoDB GridFS storage for community health updates and K-means leaf masks.',
      },
    ],
    metrics: [
      { label: 'Plant classes', value: '86' },
      { label: 'ASEAN crops', value: '25' },
      { label: 'Model groups', value: '5' },
      { label: 'Languages', value: 'EN / MY' },
    ],
  },
  {
    slug: 'gym-management-system',
    title: 'Gym Management System',
    role: 'AI & Full-Stack Engineer',
    problem:
      'Gym operators lose members silently without early disengagement alerts, while new members struggle to select training packages aligned with their fitness goals and weekly schedule.',
    solution:
      'Engineered gym-ml-service (FastAPI + scikit-learn + pandas) with a 34-feature temporal pipeline, strict data-leakage guard, 30-day churn risk scoring with top-3 plain-language reason codes, and a 6-factor hybrid package recommender proxied by a Spring Boot 3.5 + React 18 platform.',
    result:
      'Achieved 0.92 ROC-AUC and 0.62 PR-AUC on held-out 5-month churn evaluation (+25% PR-AUC from preserving full booking lifecycles) and an 89% top-pick goal match (81% top-3 hit rate) in recommender replay.',
    stack: ['Python', 'FastAPI', 'scikit-learn', 'Spring Boot 3.5', 'React 18', 'MySQL & Redis'],
    demo: 'https://gym-management-system-react-eight.vercel.app',
    repo: 'https://github.com/thantzinmoe-coding/gym-ml-service',
    repos: [
      { label: 'ML Service (FastAPI)', url: 'https://github.com/thantzinmoe-coding/gym-ml-service' },
      { label: 'Backend API (Spring Boot)', url: 'https://github.com/thantzinmoe-coding/gym-management-system-java' },
      { label: 'Frontend SPA (React)', url: 'https://github.com/thantzinmoe-coding/gym-management-system-react' },
    ],
    caseStudy: '/projects/gym-management-system',
    diagramId: 'gym',
    overview:
      'A multi-service gym operations and predictive retention platform uniting a Spring Boot 3.5 REST/WebSocket API, a React 18 TypeScript SPA, and a dedicated Python FastAPI ML microservice for churn prediction and personalized package ranking.',
    highlights: [
      {
        title: 'Leakage-Guarded Temporal Feature Pipeline',
        detail:
          'Computes 34 non-PII features across attendance trends, visit gaps, package progress, trainer ratings, and member profile metrics strictly prior to each snapshot timestamp T, verified by automated no-leakage tests.',
      },
      {
        title: 'Explainable 30-Day Churn Prediction',
        detail:
          'Compares logistic regression and gradient boosting on time-based splits and attaches up to 3 actionable plain-language reasons per at-risk member (excluding sensitive attributes like age/BMI from explanations), enabling trainers to message members directly via STOMP WebSocket chat.',
      },
      {
        title: '6-Factor Churn-Aware Hybrid Recommender',
        detail:
          'Scores open packages by goal fit, usual schedule fit, smoothed trainer rating, peer retention among similar-goal members, recent popularity, and price fit — boosting schedule and trainer weights for high-risk members (≥ 30% churn risk).',
      },
      {
        title: 'Production ML Ops & Cold-Start Resilience',
        detail:
          'Ships read-only MySQL TLS queries, synthetic ground-truth data generation (gym-ml-synth) for evaluation, one-click admin model retraining, and cold-start synthetic fallback weights.',
      },
    ],
    metrics: [
      { label: 'Churn ROC-AUC', value: '0.92' },
      { label: 'Churn PR-AUC', value: '0.62' },
      { label: 'Goal match (top-1)', value: '89%' },
      { label: 'Top-3 hit rate', value: '81%' },
    ],
  },
  {
    slug: 'doctor-appointment-system',
    title: 'Doctor Appointment System',
    role: 'Full-Stack & Systems Architect',
    problem:
      'Legacy healthcare booking workflows coupled UI and raw SQL directly, lacked brute-force-resistant verification, and broke down across multi-hospital schedules and bilingual users.',
    solution:
      'Refactored a PHP 8.2 platform into a 7-bounded-context Modular Monolith following Domain-Driven Design and Hexagonal Architecture (CommandBus, QueryBus, EventBus), backed by Redis SHA-256 OTP verification, Cloudinary media resolution, and Brevo transactional email.',
    result:
      'Enforced strict module boundaries via ArchitectureTest and deptrac.yaml across 8 test suites, powering 32 hospitals, 71 specialist doctors, and 350+ weekly schedule slots in a cloud-ready Docker/Railway deployment.',
    stack: ['PHP 8.2', 'DDD / Hexagonal', 'MySQL 8', 'Redis', 'Docker', 'Bootstrap 5'],
    demo: 'https://doctorappointmentsystemphp-production.up.railway.app',
    repo: 'https://github.com/thantzinmoe-coding/doctor_appointment_system_php',
    repos: [
      {
        label: 'DAS Healthcare Repo',
        url: 'https://github.com/thantzinmoe-coding/doctor_appointment_system_php',
      },
    ],
    caseStudy: '/projects/doctor-appointment-system',
    diagramId: 'das',
    overview:
      'DAS Healthcare is a bilingual (English / Myanmar) hospital discovery, specialist booking, geolocation-assisted emergency intake, and role-based clinical operations platform refactored into a strict DDD Modular Monolith.',
    highlights: [
      {
        title: '7 Bounded Contexts + Enforced Hexagonal Boundaries',
        detail:
          'Separates Identity, Directory, Appointment, Emergency, Chat, Notification, and Backoffice around a Shared Kernel, communicating exclusively via in-memory Command, Query, and Event buses verified by ArchitectureTest and Deptrac.',
      },
      {
        title: 'Redis-Backed SHA-256 OTP Hardening',
        detail:
          'Implements a zero-dependency RESP2 RedisClient supporting TLS/ACL to store hashed OTPs with 300s–600s TTLs and automatic lockout after 5 failed attempts across registration, password reset, and verified-email profile updates.',
      },
      {
        title: 'Event-Driven Notifications & Hybrid Media',
        detail:
          'Dispatches HTML emails via Brevo v3 HTTPS API (with PHPMailer SMTP fallback locally) on domain events, while MediaUrl resolves both Cloudinary HTTPS uploads and local disk assets transparently.',
      },
      {
        title: 'Automated Verification & Cloud Seeding',
        detail:
          'Includes php -l linting, 8 module test suites in tests/run.php, health readiness checks (/DAS/health?check=deps), and an idempotent production seeder for Aiven Managed MySQL and Cloudinary.',
      },
    ],
    metrics: [
      { label: 'Bounded contexts', value: '7' },
      { label: 'Seeded hospitals', value: '32' },
      { label: 'Specialist doctors', value: '71' },
      { label: 'Test suites', value: '8' },
    ],
  },
];

export type SkillLevel = 'daily' | 'familiar';

export const toolbox: { title: string; items: { name: string; level: SkillLevel }[] }[] = [
  {
    title: 'Backend & API',
    items: [
      { name: 'Java / Spring Boot', level: 'daily' },
      { name: 'Node.js', level: 'daily' },
      { name: 'REST & GraphQL', level: 'daily' },
      { name: 'Go', level: 'familiar' },
    ],
  },
  {
    title: 'Frontend & UI',
    items: [
      { name: 'React', level: 'daily' },
      { name: 'TypeScript', level: 'daily' },
      { name: 'Astro / Next.js', level: 'familiar' },
      { name: 'Tailwind CSS', level: 'familiar' },
    ],
  },
  {
    title: 'AI & Data',
    items: [
      { name: 'Python', level: 'daily' },
      { name: 'LLM APIs & RAG', level: 'daily' },
      { name: 'PyTorch', level: 'familiar' },
      { name: 'Pandas', level: 'familiar' },
    ],
  },
  {
    title: 'DevOps & DB',
    items: [
      { name: 'PostgreSQL', level: 'daily' },
      { name: 'Docker', level: 'daily' },
      { name: 'GitHub Actions', level: 'familiar' },
      { name: 'Redis', level: 'familiar' },
    ],
  },
];

export type Certificate = {
  title: string;
  award: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  project?: string;
};

export const certificates: Certificate[] = [
  {
    title: 'Korea-ASEAN AI Youth Festa 2026',
    award: 'Certificate of Participation',
    issuer: 'NIPA · DOST · AECT (Metro Manila, Philippines)',
    date: 'Nov 2026',
    description:
      'Represented AgroGuard at the 2026 Korea-ASEAN AI Development & Startup Competition in Bonifacio Global City.',
    image: '/certificates/korea-asean-ai-youth-festa-2026.jpg',
    project: 'AgroGuard',
  },
  {
    title: 'UIT Innovative Hackathon 2026',
    award: 'Honorable Mention',
    issuer: 'University of Information Technology (UIT)',
    date: 'Jul 2026',
    description:
      'Awarded to Team Binary Brain for building AgroGuard during the 2025–2026 Academic Year hackathon (22–24 July 2026).',
    image: '/certificates/uit-hackathon-2026.jpg',
    project: 'AgroGuard',
  },
  {
    title: 'Myanmar Science Festival 2025 HackAtom',
    award: 'Second Prize',
    issuer: 'UIT · Yangon Technological University',
    date: 'Nov 2025',
    description:
      'Certificate of Appreciation for winning Second Prize as a team member in the Myanmar Science Festival 2025 HackAtom Competition.',
    image: '/certificates/myanmar-science-festival-2025.jpg',
  },
];

export const labIntro = 'Experiments, tools, and things I built to learn.';

export const lab = [
  {
    tag: 'Local AI / Utility',
    title: 'Placeholder Script',
    text: 'Placeholder: a small tool or local-model experiment and what it does.',
    href: '#',
  },
  {
    tag: 'Algorithms / Sim',
    title: 'Placeholder Simulation',
    text: 'Placeholder: an algorithm visualiser or simulation you wrote.',
    href: '#',
  },
  {
    tag: '3D / Creative',
    title: 'Placeholder 3D Work',
    text: 'Placeholder: a 3D scene, shader, or creative coding piece.',
    href: '#',
  },
];
