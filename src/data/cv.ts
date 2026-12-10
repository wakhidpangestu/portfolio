import { PROFILE } from "@/data/profile";

export interface CvContactLink {
  label: string;
  display: string;
  href: string;
}

export interface CvExperience {
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string;
}

export interface CvProject {
  name: string;
  badge: string;
  links: { label: string; display: string; href: string }[];
  bullets: string[];
  stack: string;
}

export interface CvEducation {
  school: string;
  degree: string;
  period: string;
  metric: string;
  coursework: string;
}

export interface CvCertificationGroup {
  issuer: string;
  items: { title: string; detail: string; verifyUrl?: string }[];
}

export interface CvSkillRow {
  category: string;
  items: string;
}

export const CV_DATA = {
  name: PROFILE.name,
  handle: "zenspectra",
  headline: "Full-Stack, AI Systems & Web3 Engineer",
  affiliation: "S1 Teknik Informatika, Universitas Indraprasta PGRI (UNINDRA)",
  location: PROFILE.location,
  pdfUrl: PROFILE.cvUrl,
  contacts: [
    {
      label: "Email",
      display: PROFILE.contact.email,
      href: `mailto:${PROFILE.contact.email}`,
    },
    {
      label: "Phone",
      display: PROFILE.contact.phone,
      href: "tel:+6285190615356",
    },
    {
      label: "GitHub",
      display: "github.com/wakhidpangestu",
      href: PROFILE.contact.github,
    },
    {
      label: "LinkedIn",
      display: "linkedin.com/in/wakhidpangestu",
      href: PROFILE.contact.linkedin,
    },
    {
      label: "Portfolio",
      display: "wakhidpangestu.web.id",
      href: PROFILE.url,
    },
    {
      label: "ZenLab Studio",
      display: "zenlabstudio.biz.id",
      href: PROFILE.contact.studio,
    },
  ] as CvContactLink[],
  summary:
    "Full-Stack, AI Systems & Web3 Engineer shipping production SaaS, decentralized subnets, and OSINT security tooling, notably achieving multiple national and global hackathon placements solo across a focused 2-month sprint. Informatics Engineering undergraduate at Universitas Indraprasta PGRI (GPA 3.72/4.00) with 2+ years of engineering experience as Founder & CTO at ZenLab Studio and Technical Mentor (AI Engineer Path) at Dicoding Community Network UNINDRA.",
  highlights: [
    { metric: "2+ Years", label: "Production Engineering" },
    { metric: "6 Placements", label: "National & Global Hackathons" },
    { metric: "#7 Solo Top 10", label: "IMPHNEN 303 (Score 414.7)" },
    { metric: "GPA 3.72/4.00", label: "S1 Informatics (UNINDRA)" },
  ],
  experiences: [
    {
      company: "ZenLab Studio",
      companyUrl: "https://zenlabstudio.biz.id",
      role: "Founder, CTO & Full-Stack Engineer",
      period: "Aug 2023 - Present",
      location: "Jakarta, Indonesia",
      bullets: [
        "Founded a SaaS startup and software engineering studio (zenlabstudio.biz.id) delivering production web platforms, custom software, and digital products for SMEs through enterprise clients.",
        "Architected full-stack web apps, an internal Admin OS, Ask AI Gemini workflows, and automated proposal and demo pipelines using Next.js, TypeScript, Supabase Postgres 17 with RLS, Supabase Realtime, and Vercel.",
        "Launched a minimalist branded bio-link hub (link.zenlabstudio.biz.id) and expanded studio operations into on-demand gadget diagnostics and repair via Teknify.id.",
        "Led product architecture, UI/UX engineering, REST API integration, deployment, and end-to-end client delivery.",
      ],
      stack:
        "Next.js, TypeScript, React, Supabase (Postgres 17 + RLS, Realtime), Gemini AI, Node.js, Tailwind CSS, Vercel",
    },
    {
      company: "Dicoding Community Network UNINDRA",
      role: "Technical Mentor (AI Engineer Path)",
      period: "Nov 2025 - May 2026",
      location: "Jakarta, Indonesia",
      bullets: [
        "Mentored university learners across the AI Engineer path covering Python, AI/ML fundamentals, LLMs, RAG, AI Agents, LangChain, and practical API integration workflows.",
        "Served as technical speaker for Breaking Into Data & AI (Jan 2026), presenting applied AI engineering pipelines and modern developer tooling.",
      ],
      stack: "Python, LLMs, RAG, AI Agents, LangChain, REST APIs",
    },
    {
      company: "CV. Fenta Mitra Teknologi",
      role: "IT Support Technician",
      period: "Jan 2023 - May 2023",
      location: "Depok, Indonesia",
      bullets: [
        "Installed and configured Windows operating systems across 30+ workstations and executed preventive hardware and system health maintenance.",
        "Diagnosed hardware, local network, peripheral, and Active Directory user account issues to maintain daily workstation uptime.",
      ],
      stack: "Windows Administration, Active Directory, Linux, MikroTik, Git",
    },
  ] as CvExperience[],
  projects: [
    {
      name: "Vantage",
      badge: "2026 Bittensor Global Hackathon | Track 1 (NetUID 682)",
      links: [
        {
          label: "Live",
          display: "vantage-subnet.vercel.app",
          href: "https://vantage-subnet.vercel.app",
        },
        {
          label: "GitHub",
          display: "github.com/wakhidpangestu/vantage-subnet",
          href: "https://github.com/wakhidpangestu/vantage-subnet",
        },
      ],
      bullets: [
        "Engineered a decentralized geo-vantage anti-cloaking and wallet-drainer threat intelligence subnet on Bittensor (NetUID 682) with Hard Gate scoring and /24 Sybil resistance.",
        "Built a Hybrid Rust-First Runtime (tokio, axum, ML-DSA-65 PQC) paired with a Python Bittensor v11 CRv3/Yuma3 bridge, hardened Playwright browser sandbox, Foundry EVM registry (VantageThreatRegistry.sol), and Chrome MV3 pre-click wallet guard.",
      ],
      stack:
        "Rust (tokio, axum, ML-DSA-65), Python, Bittensor v11, Playwright, Foundry / Solidity, Chrome MV3, Next.js",
    },
    {
      name: "R303 / JUDOLRADAR OS",
      badge: "IMPHNEN Hackathon 303 | Top Final #7 (Fase 2, Score 414.7) | Only Solo Entry in Top 10",
      links: [
        {
          label: "GitHub",
          display: "github.com/wakhidpangestu/R303",
          href: "https://github.com/wakhidpangestu/R303",
        },
      ],
      bullets: [
        "Ranked Top Final #7 in Fase 2 (Score 414.7) as the only solo entry in the Top 10 out of 40 advancing teams (final winner announcement pending).",
        "Developed a passive cyber OSINT and anti-illegal-gambling intelligence workbench indexing 1.88M+ TrustPositif domains in SQLite WAL with 12 OSINT tools, a WebGL 3D Syndicate Network Graph, and 3-pass deterministic verification.",
      ],
      stack: "Python, SQLite WAL, WebGL, OSINT Tooling, Scrapling",
    },
    {
      name: "Guyub",
      badge: "GDGoC ITB STACK 2026 | Top 20 Best Project & Top Semifinalist",
      links: [
        {
          label: "Live",
          display: "guyubapp.web.id",
          href: "https://guyubapp.web.id",
        },
        {
          label: "GitHub",
          display: "github.com/wakhidpangestu/guyub",
          href: "https://github.com/wakhidpangestu/guyub",
        },
      ],
      bullets: [
        "Built an all-in-one community and campus event operations platform unifying admin, organizer, committee, and attendee workflows with Merkle tree certificate verification across web and mobile.",
      ],
      stack: "Flutter, Dart, Firebase, Cloud Functions, Firestore, Merkle Proofs",
    },
    {
      name: "ZAP (Zero Answer Policy)",
      badge: "LOGICODIX 2026 | #10 Top Semifinalist",
      links: [
        {
          label: "Live",
          display: "chatzap.web.id",
          href: "https://chatzap.web.id",
        },
        {
          label: "GitHub",
          display: "github.com/wakhidpangestu/ZAP",
          href: "https://github.com/wakhidpangestu/ZAP",
        },
      ],
      bullets: [
        "Created a Socratic cognitive AI math tutor and real-time Three.js/WebGL 3D interactive whiteboard backed by SymPy deterministic verification to guide students step by step without revealing answers.",
      ],
      stack: "Next.js, TypeScript, Three.js / WebGL, Python, SymPy",
    },
    {
      name: "Zaky",
      badge: "UINIC 8.0 | #9 Top Semifinalist",
      links: [
        {
          label: "Live",
          display: "zakyapp.vercel.app",
          href: "https://zakyapp.vercel.app",
        },
        {
          label: "GitHub",
          display: "github.com/wakhidpangestu/zaky",
          href: "https://github.com/wakhidpangestu/zaky",
        },
      ],
      bullets: [
        "Architected a federated zakat verification network implementing 4-eyes segregation, append-only hash-chain audit trails, Ed25519 cross-institutional cryptographic attestation, and a 3D office simulation.",
      ],
      stack: "Next.js, TypeScript, PostgreSQL, Three.js, Ed25519, Tailwind CSS",
    },
    {
      name: "Pandu",
      badge: "ETHJKT Hackathon 2026 | #12 Placement",
      links: [
        {
          label: "Live",
          display: "panduweb3.my.id",
          href: "https://www.panduweb3.my.id",
        },
        {
          label: "GitHub",
          display: "github.com/PANDUWEB3/pandu",
          href: "https://github.com/PANDUWEB3/pandu",
        },
      ],
      bullets: [
        "Built a Web3 real-world asset (RWA) prototype during the Ethereum Jakarta hackathon exploring composable onchain rails for real-world asset accessibility.",
      ],
      stack: "TypeScript, Solidity, Viem, Ethereum",
    },
  ] as CvProject[],
  education: [
    {
      school: "Universitas Indraprasta PGRI (UNINDRA)",
      degree: "S1 Teknik Informatika (Bachelor of Technology, Informatics Engineering)",
      period: "Jul 2024 - Sep 2028",
      metric: "GPA 3.72 / 4.00",
      coursework:
        "Java Programming, Object-Oriented Programming, Database Design & SQL, Backend Development, Data Structures & Algorithms",
    },
    {
      school: "SMK Negeri 3 Depok",
      degree: "High School Diploma, Computer and Network Engineering",
      period: "Jun 2021 - Mar 2024",
      metric: "Grade 87 / 100",
      coursework:
        "MikroTik RouterOS, Cisco Packet Tracer, Linux & Windows Administration, HTML/CSS/JavaScript, SQL, Git",
    },
  ] as CvEducation[],
  certificationGroups: [
    {
      issuer: "Dicoding",
      items: [
        {
          title: "Belajar Dasar AI",
          detail: "Dicoding Indonesia, Dec 2025 - Dec 2028",
          verifyUrl: "https://www.dicoding.com/certificates/ERZR233GQPYV",
        },
        {
          title: "Speaker: Breaking Into Data & AI",
          detail: "Dicoding Community Network UNINDRA, Jan 2026",
        },
      ],
    },
    {
      issuer: "Microsoft",
      items: [
        {
          title: "Security, Compliance & Identity Fundamentals",
          detail: "Microsoft, Jun 2024",
        },
        {
          title: "Azure AI Fundamentals",
          detail: "CloudSewa, Jan 2024",
        },
      ],
    },
    {
      issuer: "HackerRank",
      items: [
        {
          title: "JavaScript (Intermediate)",
          detail: "Jul 2024",
          verifyUrl: "https://www.hackerrank.com/certificates/75328e78dde4",
        },
        {
          title: "JavaScript (Basic)",
          detail: "Jul 2024",
          verifyUrl: "https://www.hackerrank.com/certificates/cf104734bb0d",
        },
      ],
    },
    {
      issuer: "freeCodeCamp",
      items: [
        {
          title: "Front End Development Libraries",
          detail: "Jul 2023",
          verifyUrl:
            "https://www.freecodecamp.org/certification/h1ddd/front-end-development-libraries",
        },
        {
          title: "Responsive Web Design",
          detail: "Jun 2023",
          verifyUrl:
            "https://www.freecodecamp.org/certification/h1ddd/responsive-web-design",
        },
      ],
    },
    {
      issuer: "HackQuest",
      items: [
        {
          title: "Ethereum Builder & Arbitrum Builder",
          detail: "Web3 Credentials",
        },
      ],
    },
  ] as CvCertificationGroup[],
  skills: [
    {
      category: "Languages",
      items:
        "TypeScript, JavaScript, Python, Rust, Java, Solidity, Dart, PHP, SQL",
    },
    {
      category: "Frontend & Mobile",
      items:
        "Next.js, React, Tailwind CSS, Flutter, Three.js / WebGL, Electron, Kotlin",
    },
    {
      category: "Backend & Databases",
      items:
        "Node.js, PostgreSQL, Supabase (Postgres 17 + RLS, Realtime), SQLite WAL, Firebase, REST APIs",
    },
    {
      category: "AI & Agents",
      items: "LLMs, RAG, AI Agents, LangChain, Gemini AI, SymPy",
    },
    {
      category: "Web3 & Security",
      items:
        "Bittensor (v11 CRv3/Yuma3), Ethereum / EVM, Foundry, Viem, ML-DSA-65 PQC, Ed25519, OSINT",
    },
    {
      category: "DevOps & Infra",
      items: "Git, Vercel, AWS, Playwright, Linux, MikroTik RouterOS",
    },
  ] as CvSkillRow[],
} as const;
