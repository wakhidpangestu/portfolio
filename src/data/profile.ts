export interface RichTextSegment {
  text: string;
  bold?: boolean;
  icon?: string;
  iconAlt?: string;
  href?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  logo: string;
  logoFit?: "cover" | "contain";
  bullets: RichTextSegment[][];
  tech: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  iconFit?: "cover" | "contain";
  badge?: string;
  website?: string;
  github?: string;
  tags: string[];
}

export interface CompetitionItem {
  title: string;
  placement: string;
  project: string;
  href: string;
  logo: string;
  logoFit?: "cover" | "contain";
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
  logo: string;
  logoFit?: "cover" | "contain";
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  logo: string;
  href: string;
  primaryBadge: string;
  secondaryBadge: string;
  summary: RichTextSegment[];
  highlightsLabel: string;
  highlights: { label: string; detail?: string; icon?: string }[];
}

export const PROFILE = {
  name: "Wakhid Pangestu",
  shortName: "Wakhid",
  initials: "WP",
  role: "Software Engineer, AI & Web3 Builder",
  url: "https://www.wakhidpangestu.web.id",
  location: "Jakarta, Indonesia",
  avatar: "/me.png",
  cvUrl: "/CV_Wakhid_Pangestu_EN.pdf",
  avatarBadge: {
    label: "ZenLab Studio",
    icon: "/zenlab.svg",
  },
  hero: {
    headlinePrefix: "I build",
    headlineMiddle: "& ship",
    headlineMuted: "AI & full-stack apps.",
    headlineIcon: "/zenlab.svg",
    headlineIconAlt: "ZenLab Studio",
    bioSegments: [
      { text: "Software engineer building production web apps, AI agents, and Web3 prototypes. Currently Founder & CTO at " },
      { text: "ZenLab Studio", icon: "/zenlab.svg", iconAlt: "ZenLab Studio", href: "https://zenlabstudio.biz.id" },
      { text: " and AI Technical Mentor at " },
      { text: "Dicoding UNINDRA", icon: "/dicoding.svg", iconAlt: "Dicoding Community Network UNINDRA" },
      { text: "." },
    ] as RichTextSegment[],
  },
  contact: {
    email: "wakhidpangestu1@gmail.com",
    phone: "+62 851-9061-5356",
    github: "https://github.com/wakhidpangestu",
    linkedin: "https://www.linkedin.com/in/wakhidpangestu",
    instagram: "https://www.instagram.com/wakhidpangestu/",
    studio: "https://zenlabstudio.biz.id",
    bioLinkHub: "https://link.zenlabstudio.biz.id",
  },
  marqueeLogos: [
    { name: "ZenLab Studio", src: "/zenlab.svg", fit: "cover" as const },
    { name: "GDGoC ITB STACK 2026", src: "/gdg.svg", fit: "contain" as const },
    { name: "ZAP (Zero Answer Policy)", src: "/zap.svg", fit: "cover" as const },
    { name: "Zaky", src: "/zaky.svg", fit: "cover" as const },
    { name: "Guyub", src: "/guyub.svg", fit: "contain" as const },
    { name: "Pandu Web3", src: "/pandu.svg", fit: "contain" as const },
    { name: "R303 (JUDOLRADAR OS)", src: "/r303.svg", fit: "cover" as const },
    { name: "LOGICODIX 2026", src: "/logicodix.png", fit: "contain" as const },
    { name: "UINIC 8.0", src: "/uinic.png", fit: "contain" as const },
    { name: "ETHJKT Hackathon", src: "/ethjkt.png", fit: "contain" as const },
    { name: "SAWARGA", src: "/sawarga.svg", fit: "cover" as const },
    { name: "Teknify.id", src: "/teknify.svg", fit: "contain" as const },
  ],
  workedIn: [
    { name: "ZenLab Studio", logo: "/zenlab.svg", fit: "cover" as const },
    { name: "Dicoding UNINDRA", logo: "/dicoding.svg", fit: "cover" as const },
    { name: "Teknify.id", logo: "/teknify.svg", fit: "contain" as const },
    { name: "Ethereum Jakarta", logo: "/ethjkt.png", fit: "contain" as const },
    { name: "GDGoC ITB", logo: "/gdg.svg", fit: "contain" as const },
    { name: "UNINDRA", logo: "/unindra.png", fit: "contain" as const },
    { name: "CV. Fenta Mitra Teknologi", logo: "/fenta.svg", fit: "cover" as const },
  ],
  about: {
    heading: "Building full-stack, AI, and Web3 products",
    pillars: [
      {
        title: "Shipping production software",
        icon: "/zenlab.svg",
        iconFit: "cover" as const,
        segments: [
          { text: "I am a software engineer with " },
          { text: "more than three years of hands-on experience", bold: true },
          { text: " turning ideas into reliable digital products. As Founder & CTO of " },
          { text: "ZenLab Studio", icon: "/zenlab.svg", iconAlt: "ZenLab Studio", href: "https://zenlabstudio.biz.id" },
          { text: ", I build full-stack web apps, custom Admin OS dashboards, Gemini AI workflows, and real-time systems backed by Supabase and PostgreSQL." },
        ] as RichTextSegment[],
      },
      {
        title: "Competing in national hackathons",
        icon: "/gdg.svg",
        iconFit: "contain" as const,
        segments: [
          { text: "I thrive under tight sprint deadlines, placing in the " },
          { text: "top semifinals across 4 national competitions", bold: true },
          { text: ": " },
          { text: "GDGoC ITB STACK", icon: "/gdg.svg", iconAlt: "GDGoC ITB" },
          { text: ", " },
          { text: "UINIC 8.0", icon: "/uinic.png", iconAlt: "UINIC 8.0" },
          { text: " (#9), " },
          { text: "LOGICODIX", icon: "/logicodix.png", iconAlt: "LOGICODIX" },
          { text: " (#10), and " },
          { text: "ETHJKT", icon: "/ethjkt.png", iconAlt: "ETHJKT" },
          { text: " (#12), spanning AI tutoring, cryptographic audit trails, event ops, and Web3 RWAs." },
        ] as RichTextSegment[],
      },
      {
        title: "Mentoring AI builders",
        icon: "/dicoding.svg",
        iconFit: "cover" as const,
        segments: [
          { text: "At " },
          { text: "Dicoding Community Network UNINDRA", bold: true, icon: "/dicoding.svg", iconAlt: "Dicoding" },
          { text: ", I mentor students through the AI Engineer path covering Python, LLMs, RAG, AI Agents, and LangChain, and spoke at " },
          { text: "Breaking Into Data & AI", bold: true },
          { text: " to help peers bridge fundamentals with real-world shipping." },
        ] as RichTextSegment[],
      },
    ],
    stats: [
      { emoji: "🏆", value: "4x", label: "National top semifinals" },
      { emoji: "🎓", value: "10", label: "Verified credentials" },
      { emoji: "🗓️", value: "3+", label: "Years building software" },
    ],
  },
  experiences: [
    {
      company: "ZenLab Studio",
      role: "Founder, CTO & Software Engineer",
      period: "Aug 2023 - Present",
      logo: "/zenlab.svg",
      logoFit: "cover",
      bullets: [
        [
          { text: "Founded a " },
          { text: "SaaS startup and software engineering studio", bold: true },
          { text: " (" },
          { text: "zenlabstudio.biz.id", href: "https://zenlabstudio.biz.id" },
          { text: ") shipping custom websites, business platforms, and digital products for SMEs through enterprise clients." },
        ],
        [
          { text: "Architected and deployed full-stack web apps, an internal " },
          { text: "Admin OS", bold: true },
          { text: ", an " },
          { text: "Ask AI Gemini assistant", bold: true },
          { text: ", and real-time pipelines using Next.js, TypeScript, Supabase Realtime, and Vercel." },
        ],
        [
          { text: "Launched a minimalist branded bio-link hub (" },
          { text: "link.zenlabstudio.biz.id", href: "https://link.zenlabstudio.biz.id" },
          { text: ") and expanded into on-demand gadget diagnostics and repair via " },
          { text: "Teknify.id", bold: true, icon: "/teknify.svg", iconAlt: "Teknify.id" },
          { text: "." },
        ],
        [
          { text: "Led product strategy, UI/UX engineering, REST API integration, deployment, and end-to-end client operations." },
        ],
      ],
      tech: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Node.js", "Supabase", "PostgreSQL", "Gemini API", "Vercel"],
    },
    {
      company: "Dicoding Community Network UNINDRA",
      role: "Technical Mentor (AI Engineer Path)",
      period: "Nov 2025 - May 2026",
      logo: "/dicoding.svg",
      logoFit: "cover",
      bullets: [
        [
          { text: "Mentored participants across the " },
          { text: "AI Engineer learning path", bold: true },
          { text: ", covering Python, AI/ML fundamentals, LLMs, RAG, AI Agents, LangChain, and practical API integration workflows." },
        ],
        [
          { text: "Served as technical speaker for " },
          { text: "Breaking Into Data & AI", bold: true },
          { text: " (Jan 2026), sharing applied AI engineering workflows, emerging tooling, and career pathways." },
        ],
        [
          { text: "Collaborated with fellow mentors and organizers to shape technical sessions, hands-on projects, and community learning programs." },
        ],
      ],
      tech: ["Python", "LLMs", "RAG", "AI Agents", "LangChain", "REST APIs"],
    },
    {
      company: "Freelance Software Engineer",
      role: "Full-Stack & Frontend Developer",
      period: "May 2024 - Present",
      logo: "/freelance.svg",
      logoFit: "cover",
      bullets: [
        [
          { text: "Built responsive " },
          { text: "landing pages, company profile sites, booking showcases, and custom CMS platforms", bold: true },
          { text: " with React (Hooks), Next.js, TypeScript, Tailwind CSS, and SCSS/SASS." },
        ],
        [
          { text: "Integrated RESTful APIs with Node.js, PHP, and SQL/PostgreSQL backends, managing Git workflows, unit testing, and cloud deployments on Vercel and AWS." },
        ],
        [
          { text: "Managed client discovery, scoping, iterative delivery, and ongoing maintenance independently." },
        ],
      ],
      tech: ["TypeScript", "React", "Next.js", "Node.js", "PHP", "PostgreSQL", "SCSS/SASS", "Git", "Vercel", "AWS"],
    },
    {
      company: "CV. Fenta Mitra Teknologi",
      role: "IT Support Technician",
      period: "Jan 2023 - May 2023",
      logo: "/fenta.svg",
      logoFit: "cover",
      bullets: [
        [
          { text: "Installed and configured Windows operating systems across " },
          { text: "30+ organizational workstations", bold: true },
          { text: " and executed preventive maintenance checks." },
        ],
        [
          { text: "Diagnosed and resolved hardware, software, local network, printer, and peripheral connectivity issues." },
        ],
        [
          { text: "Assisted with Active Directory user account management, OS deployments, software updates, and support documentation." },
        ],
      ],
      tech: ["Linux", "MikroTik", "Git"],
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: "zenlab-studio",
      name: "ZenLab Studio",
      tagline: "SaaS studio platform, Admin OS, Gemini AI & Realtime CRM.",
      description:
        "Official production platform for ZenLab Studio featuring an editorial agency storefront, internal Admin OS, Ask AI Gemini assistant, live Google Calendar sync, and Supabase Realtime lead & proposal pipelines.",
      icon: "/zenlab.svg",
      iconFit: "cover",
      badge: "Production Live",
      website: "https://zenlabstudio.biz.id",
      tags: ["Next.js", "TypeScript", "Supabase", "Gemini API", "Tailwind CSS", "Vercel"],
    },
    {
      id: "zap",
      name: "ZAP (Zero Answer Policy)",
      tagline: "Socratic AI math tutor and real-time 3D whiteboard.",
      description:
        "Socratic cognitive AI math tutor and real-time 3D interactive whiteboard powered by Three.js/WebGL and SymPy deterministic verification, guiding students to discover solutions step by step instead of handing out answers.",
      icon: "/zap.svg",
      iconFit: "cover",
      badge: "LOGICODIX 2026 · #10 Top Semifinalist",
      website: "https://chatzap.web.id",
      github: "https://github.com/wakhidpangestu/ZAP",
      tags: ["Next.js", "TypeScript", "Three.js", "Python", "SymPy", "AI Tutor"],
    },
    {
      id: "zaky",
      name: "Zaky",
      tagline: "Federated zakat verification network with Ed25519 audit.",
      description:
        "Federated zakat distribution verification network featuring 4-eyes segregation, append-only hash-chain audit trails, Ed25519 cross-institutional cryptographic attestation, and an interactive 3D office simulation.",
      icon: "/zaky.svg",
      iconFit: "cover",
      badge: "UINIC 8.0 · #9 Top Semifinalist",
      website: "https://zakyapp.vercel.app",
      github: "https://github.com/wakhidpangestu/zaky",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Three.js", "Ed25519", "Tailwind CSS"],
    },
    {
      id: "guyub",
      name: "Guyub",
      tagline: "Community & campus event operations with Merkle proof.",
      description:
        "All-in-one event operations and transparent community platform unifying admin, organizer, committee, and attendee workflows with Merkle certificate verification across web and mobile.",
      icon: "/guyub.svg",
      iconFit: "contain",
      badge: "GDGoC ITB STACK 2026 · Top Semifinalist",
      website: "https://guyubapp.web.id",
      github: "https://github.com/wakhidpangestu/guyub",
      tags: ["Flutter", "Dart", "Firebase", "Cloud Functions", "Firestore"],
    },
    {
      id: "pandu",
      name: "Pandu",
      tagline: "Web3 real-world asset (RWA) rails on Ethereum.",
      description:
        "A Web3 real-world asset (RWA) prototype built during ETHJKT exploring how onchain rails can make real-world assets more accessible, transparent, and composable.",
      icon: "/pandu.svg",
      iconFit: "contain",
      badge: "ETHJKT Hackathon 2026 · #12",
      website: "https://www.panduweb3.my.id",
      github: "https://github.com/PANDUWEB3/pandu",
      tags: ["Web3", "RWA", "Solidity", "Viem", "Ethereum"],
    },
    {
      id: "r303",
      name: "R303 (JUDOLRADAR OS)",
      tagline: "Passive OSINT radar & 3D syndicate graph for anti-judol.",
      description:
        "Cyber OSINT and anti-illegal-gambling intelligence workbench indexing 1.88M+ TrustPositif domains in SQLite WAL with 12 interactive OSINT tools, a WebGL 3D Syndicate Network Graph, and 3-pass deterministic verification.",
      icon: "/r303.svg",
      iconFit: "cover",
      badge: "IMPHNEN Hackathon Anti-Judol",
      github: "https://github.com/wakhidpangestu/R303",
      tags: ["Python", "SQLite WAL", "WebGL", "OSINT", "Scrapling"],
    },
    {
      id: "zenlab-link",
      name: "ZenLab Bio-Link Hub",
      tagline: "Monochrome branded bio-link and studio catalog hub.",
      description:
        "Clean monochrome bio-link and package catalog hub deployed at link.zenlabstudio.biz.id, built as a fast, zero-bloat alternative to generic link aggregators for studio clients.",
      icon: "/zenlab.svg",
      iconFit: "cover",
      badge: "Production Live",
      website: "https://link.zenlabstudio.biz.id",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    },
    {
      id: "siperdi",
      name: "SiPerdi",
      tagline: "Smart digital attendance PWA with Face ID & Neural OCR.",
      description:
        "Smart digital presence system featuring Face Recognition, Barcode Scanning, and Neural OCR student ID registration, built with React and Supabase and optimized for iOS PWA.",
      icon: "/siperdi.svg",
      iconFit: "cover",
      website: "https://siperdi.vercel.app",
      github: "https://github.com/wakhidpangestu/SiPerdi",
      tags: ["React", "JavaScript", "Supabase", "Face Recognition", "PWA"],
    },
    {
      id: "bitnode",
      name: "Bitnode",
      tagline: "Hybrid decentralized P2P encrypted file vault.",
      description:
        "Hybrid decentralized file transfer and vault system enabling secure peer-to-peer data exchange over both internet and offline local networks using chunked transfers and end-to-end encryption.",
      icon: "/bitnode.svg",
      iconFit: "cover",
      github: "https://github.com/wakhidpangestu/Bitnode",
      tags: ["TypeScript", "P2P", "Encryption", "Offline-First"],
    },
    {
      id: "kalku-app",
      name: "Kalku App",
      tagline: "Engineering calculator for desktop & web with PV/TS charts.",
      description:
        "Modern engineering calculator built with Vite, React, and Electron supporting kinematics, ideal gas, calorimetry, Carnot efficiency, PV/TS diagrams, data export, and Windows desktop builds.",
      icon: "/kalku.svg",
      iconFit: "cover",
      website: "https://kalku-app.vercel.app",
      github: "https://github.com/wakhidpangestu/Kalku-App",
      tags: ["TypeScript", "React", "Electron", "Vite"],
    },
    {
      id: "tong-hee-love",
      name: "Tong Hee Love",
      tagline: "Next.js digital storefront for Bandung culinary UMKM.",
      description:
        "Modern Next.js web storefront and ordering experience crafted to digitize Tong Hee Love, a Bandung culinary UMKM operating since 1998.",
      icon: "/tongheelove.svg",
      iconFit: "cover",
      website: "https://tongheelove.vercel.app",
      github: "https://github.com/wakhidpangestu/WebsiteUMKM-ITsDay",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      id: "sawarga",
      name: "SAWARGA (Tim Katalis)",
      tagline: "Community air quality IoT & waste-to-value system.",
      description:
        "AIRIMPACT 2026 cross-campus proposal (UNINDRA x UNJ) combining PMS5003 + DHT22 air quality monitoring with community organic and recyclable waste valorization in Bojong Gede, Bogor.",
      icon: "/sawarga.svg",
      iconFit: "cover",
      badge: "AIRIMPACT 2026 Proposal",
      github: "https://github.com/wakhidpangestu",
      tags: ["IoT", "PMS5003", "Environmental Data", "Community System"],
    },
  ] as ProjectItem[],
  competitions: [
    {
      title: "GDGoC ITB STACK 2026",
      placement: "Top Semifinalist · Bandung",
      project: "Guyub",
      href: "https://guyubapp.web.id",
      logo: "/gdg.svg",
      logoFit: "contain",
    },
    {
      title: "UINIC 8.0 Web Development",
      placement: "#9 Top Semifinalist · Yogyakarta",
      project: "Zaky",
      href: "https://zakyapp.vercel.app",
      logo: "/uinic.png",
      logoFit: "contain",
    },
    {
      title: "LOGICODIX 2026",
      placement: "#10 Top Semifinalist · Surabaya",
      project: "ZAP (Zero Answer Policy)",
      href: "https://chatzap.web.id",
      logo: "/logicodix.png",
      logoFit: "contain",
    },
    {
      title: "ETHJKT Hackathon 2026",
      placement: "#12 Placement · Ethereum Jakarta",
      project: "Pandu (Web3 RWA)",
      href: "https://www.panduweb3.my.id",
      logo: "/ethjkt.png",
      logoFit: "contain",
    },
    {
      title: "IMPHNEN Hackathon Anti-Judol",
      placement: "2026 Submission · Cyber OSINT",
      project: "R303 / JUDOLRADAR OS",
      href: "https://github.com/wakhidpangestu/R303",
      logo: "/r303.svg",
      logoFit: "cover",
    },
    {
      title: "AIRIMPACT 2026 (Tim Katalis)",
      placement: "UNINDRA x UNJ · Air Quality IoT",
      project: "SAWARGA",
      href: "https://github.com/wakhidpangestu",
      logo: "/sawarga.svg",
      logoFit: "cover",
    },
  ] as CompetitionItem[],
  certifications: [
    {
      title: "Belajar Dasar AI",
      issuer: "Dicoding Indonesia",
      date: "Dec 2025 - Dec 2028",
      verifyUrl: "https://www.dicoding.com/certificates/ERZR233GQPYV",
      logo: "/dicoding.svg",
      logoFit: "cover",
    },
    {
      title: "Speaker: Breaking Into Data & AI",
      issuer: "Dicoding Community Network UNINDRA",
      date: "Jan 2026",
      logo: "/dicoding.svg",
      logoFit: "cover",
    },
    {
      title: "Microsoft Certified: Security, Compliance & Identity",
      issuer: "Microsoft",
      date: "Jun 2024",
      logo: "/microsoft.svg",
      logoFit: "contain",
    },
    {
      title: "Microsoft Certified: Azure AI Fundamentals",
      issuer: "CloudSewa",
      date: "Jan 2024",
      logo: "/microsoft.svg",
      logoFit: "contain",
    },
    {
      title: "JavaScript (Intermediate)",
      issuer: "HackerRank",
      date: "Jul 2024",
      verifyUrl: "https://www.hackerrank.com/certificates/75328e78dde4",
      logo: "/hackerrank.svg",
      logoFit: "cover",
    },
    {
      title: "JavaScript (Basic)",
      issuer: "HackerRank",
      date: "Jul 2024",
      verifyUrl: "https://www.hackerrank.com/certificates/cf104734bb0d",
      logo: "/hackerrank.svg",
      logoFit: "cover",
    },
    {
      title: "Front End Development Libraries",
      issuer: "freeCodeCamp",
      date: "Jul 2023",
      verifyUrl: "https://www.freecodecamp.org/certification/h1ddd/front-end-development-libraries",
      logo: "/freecodecamp.svg",
      logoFit: "cover",
    },
    {
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "Jun 2023",
      verifyUrl: "https://www.freecodecamp.org/certification/h1ddd/responsive-web-design",
      logo: "/freecodecamp.svg",
      logoFit: "cover",
    },
    {
      title: "Ethereum Builder",
      issuer: "HackQuest",
      date: "Web3 Credential",
      logo: "/hackquest.svg",
      logoFit: "cover",
    },
    {
      title: "Arbitrum Builder",
      issuer: "HackQuest",
      date: "Web3 Credential",
      logo: "/hackquest.svg",
      logoFit: "cover",
    },
  ] as CertificationItem[],
  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "Rust", "Java", "Solidity", "Dart", "PHP"],
    },
    {
      category: "Frontend & Mobile",
      items: ["Next.js", "React", "Tailwind CSS", "Flutter", "Three.js", "Electron", "Kotlin"],
    },
    {
      category: "Backend & Databases",
      items: ["Node.js", "PostgreSQL", "Supabase", "SQLite", "Firebase", "REST APIs"],
    },
    {
      category: "AI & Agents",
      items: ["LLMs", "RAG", "AI Agents", "LangChain", "Gemini API"],
    },
    {
      category: "Web3 & Systems",
      items: ["Ethereum / EVM", "Viem", "Smart Contracts", "Ed25519"],
    },
    {
      category: "DevOps & Cloud",
      items: ["Git", "Vercel", "AWS", "Linux", "MikroTik"],
    },
  ] as SkillGroup[],
  education: [
    {
      school: "Universitas Indraprasta PGRI (UNINDRA)",
      degree: "Bachelor of Technology, Informatics Engineering",
      period: "2024 - 2028",
      logo: "/unindra.png",
      href: "https://www.unindra.ac.id/",
      primaryBadge: "GPA 3.72 / 4.00",
      secondaryBadge: "Expected Sep 2028",
      summary: [
        { text: "Active " },
        { text: "AI Engineer Technical Mentor", bold: true },
        { text: " at " },
        { text: "Dicoding Community Network UNINDRA", bold: true, icon: "/dicoding.svg", iconAlt: "Dicoding" },
        { text: " and national hackathon builder shipping full-stack, AI, and Web3 software." },
      ],
      highlightsLabel: "Coursework & Highlights",
      highlights: [
        { label: "GDGoC ITB STACK", detail: "Top Semifinalist", icon: "/gdg.svg" },
        { label: "UINIC 8.0", detail: "#9 Top Semifinalist", icon: "/uinic.png" },
        { label: "LOGICODIX 2026", detail: "#10 Top Semifinalist", icon: "/logicodix.png" },
        { label: "ETHJKT", detail: "#12 Placement", icon: "/ethjkt.png" },
        { label: "Java & OOP" },
        { label: "Database Design & SQL" },
        { label: "Backend Development" },
        { label: "Data Structures & Algorithms" },
      ],
    },
    {
      school: "SMK Negeri 3 Depok",
      degree: "High School Diploma, Computer and Network Engineering",
      period: "2021 - 2024",
      logo: "/1643812092153.jpg",
      href: "https://www.smkn3depok.sch.id/",
      primaryBadge: "Grade 87 / 100",
      secondaryBadge: "Graduated Mar 2024",
      summary: [
        { text: "Built core foundations in " },
        { text: "computer networking, systems administration, and web programming", bold: true },
        { text: " before transitioning into full-stack and AI engineering." },
      ],
      highlightsLabel: "Relevant Coursework",
      highlights: [
        { label: "MikroTik RouterOS" },
        { label: "Cisco Packet Tracer" },
        { label: "Linux & Windows Admin" },
        { label: "HTML / CSS / JS" },
        { label: "SQL & Git" },
      ],
    },
  ] as EducationItem[],
  cta: {
    badge: "Open to freelance",
    titlePrefix: "Available for",
    titleMuted: "freelance projects.",
    description:
      "Full-stack web products, AI engineering workflows, or Web3 prototypes. Let's build something reliable together.",
  },
  footer: {
    copyright: "Wakhid Pangestu",
    locationText: "Based in Jakarta, shipping worldwide",
  },
} as const;
