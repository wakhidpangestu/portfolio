import { PROFILE } from "@/data/profile";

export interface CvTextPart {
  text: string;
  bold?: boolean;
  href?: string;
}

export interface CvExperience {
  company: string;
  roleLocation: string;
  period: string;
  bullets: CvTextPart[][];
  tech?: string;
}

export interface CvProject {
  title: string;
  urlDisplay: string;
  urlHref: string;
  bullets: CvTextPart[][];
  tech: string;
}

export interface CvEducation {
  school: string;
  period: string;
  degreePrefix: string;
  metric: string;
  coursework: string;
}

export interface CvAwardOrCert {
  lead: string;
  detail: string;
  links?: { label: string; href: string }[];
}

export interface CvSkillRow {
  category: string;
  items: string;
}

export const CV_DATA = {
  name: PROFILE.name,
  headline: "Full-Stack, AI Systems & Web3 Engineer",
  location: PROFILE.location,
  phone: PROFILE.contact.phone,
  email: PROFILE.contact.email,
  pdfUrl: PROFILE.cvUrl,
  links: [
    {
      display: "wakhidpangestu.web.id",
      href: PROFILE.url,
    },
    {
      display: "github.com/wakhidpangestu",
      href: PROFILE.contact.github,
    },
    {
      display: "linkedin.com/in/wakhidpangestu",
      href: PROFILE.contact.linkedin,
    },
    {
      display: "zenlabstudio.biz.id",
      href: PROFILE.contact.studio,
    },
  ],
  summary:
    "Full-Stack, AI Systems & Web3 Engineer, Founder & CTO at ZenLab Studio, and Informatics Engineering student (GPA 3.72/4.00) with 2+ years of experience operating in a Forward-Deployed Engineering (FDE) style: taking ambiguous, real-world problems from 0-to-1 into shipped production systems across AI, Web3, full-stack, and security tooling. Achieved 6+ national and global hackathon placements in a focused 2-month sprint (Vantage NetUID 682, R303 #7 Solo in Top 10, Guyub Top 20, Zaky #9, ZAP #10, Pandu #12) and mentored AI Engineer learners at Dicoding UNINDRA. Open to Forward Deployed Engineer (FDE), Founding Engineer, and AI Systems Engineer (MTS-track) roles.",
  experiences: [
    {
      company: "ZenLab Studio",
      roleLocation: "Founder, CTO & Software Engineer - Jakarta, Indonesia",
      period: "(August 2023 - Present)",
      bullets: [
        [
          { text: "Founded a SaaS startup and software engineering studio (" },
          { text: "zenlabstudio.biz.id", href: "https://zenlabstudio.biz.id" },
          {
            text: ") delivering custom websites, business platforms, and digital products for SMEs through enterprise clients.",
          },
        ],
        [
          { text: "Architected and shipped full-stack web applications, an internal " },
          { text: "Admin OS", bold: true },
          { text: ", an " },
          { text: "Ask AI Gemini assistant", bold: true },
          {
            text: ", and real-time lead pipelines using Next.js, TypeScript, Supabase Postgres 17 with RLS, Supabase Realtime, and Vercel.",
          },
        ],
        [
          { text: "Built a custom branded bio-link and catalog hub (" },
          {
            text: "link.zenlabstudio.biz.id",
            href: "https://link.zenlabstudio.biz.id",
          },
          {
            text: ") and expanded studio services into on-demand gadget diagnostics and repair via ",
          },
          { text: "Teknify.id", bold: true },
          { text: "." },
        ],
        [
          {
            text: "Led product architecture, UI/UX engineering, REST API integration, deployment, and client delivery end-to-end.",
          },
        ],
      ],
      tech: "TypeScript, Next.js, React, Tailwind CSS, Node.js, Supabase (Postgres 17 + RLS, Realtime), Gemini API, Vercel.",
    },
    {
      company: "Dicoding Community Network UNINDRA",
      roleLocation: "Technical Mentor (AI Engineer Path) - Jakarta, Indonesia",
      period: "(November 2025 - May 2026)",
      bullets: [
        [
          { text: "Mentored community participants across the " },
          { text: "AI Engineer learning path", bold: true },
          {
            text: ", covering Python, AI/ML fundamentals, LLMs, RAG, AI Agents, LangChain, and practical API integration workflows.",
          },
        ],
        [
          { text: "Served as technical speaker for " },
          { text: "Breaking Into Data & AI", bold: true },
          {
            text: " (January 2026), sharing applied AI engineering practices, emerging tooling, and career pathways.",
          },
        ],
        [
          {
            text: "Collaborated with fellow mentors and organizers to shape technical sessions, hands-on project guidance, and community learning programs.",
          },
        ],
      ],
      tech: "Python, LLMs, RAG, AI Agents, LangChain, REST APIs.",
    },
    {
      company: "CV. Fenta Mitra Teknologi",
      roleLocation: "IT Support Technician - Pancoran Mas, Depok (On-site)",
      period: "(January 2023 - May 2023)",
      bullets: [
        [
          {
            text: "Installed and configured Windows operating systems across ",
          },
          { text: "30+ organizational workstations", bold: true },
          {
            text: " and executed scheduled preventive maintenance and system health checks.",
          },
        ],
        [
          {
            text: "Diagnosed and resolved hardware, software, local network, printer, and peripheral connectivity issues to maintain workstation uptime.",
          },
        ],
        [
          {
            text: "Assisted with Active Directory user account administration, OS deployments, software updates, and technical support documentation.",
          },
        ],
      ],
    },
  ] as CvExperience[],
  projects: [
    {
      title: "Vantage - Geo-Vantage Anti-Cloaking Threat Subnet on Bittensor",
      urlDisplay: "vantage-subnet.vercel.app",
      urlHref: "https://vantage-subnet.vercel.app",
      bullets: [
        [
          {
            text: "Engineered a geo-vantage anti-cloaking and wallet-drainer threat subnet for ",
          },
          {
            text: "2026 Bittensor Global Hackathon Track 1 (NetUID 682)",
            bold: true,
          },
          {
            text: " with Hard Gate incentives and /24 Sybil resistance (",
          },
          {
            text: "github.com/wakhidpangestu/vantage-subnet",
            href: "https://github.com/wakhidpangestu/vantage-subnet",
          },
          { text: ")." },
        ],
        [
          {
            text: "Built a Hybrid Rust-First Runtime (tokio, axum, ML-DSA-65 PQC), Python Bittensor v11 CRv3/Yuma3 bridge, hardened Playwright browser sandbox, Foundry EVM (VantageThreatRegistry.sol), Chrome MV3 wallet guard, and Next.js dashboard.",
          },
        ],
      ],
      tech: "Rust (tokio, axum, ML-DSA-65 PQC), Python, Bittensor v11, Playwright, Foundry / Solidity, Chrome MV3, Next.js.",
    },
    {
      title: "R303 (JUDOLRADAR OS) - Cyber OSINT & Anti-Gambling Radar",
      urlDisplay: "github.com/wakhidpangestu/R303",
      urlHref: "https://github.com/wakhidpangestu/R303",
      bullets: [
        [
          {
            text: "IMPHNEN Hackathon 303 - Top Final #7 (Fase 2, Score 414.7, Only Solo Entry in Top 10 out of 40 teams; final winner announcement pending)",
            bold: true,
          },
          { text: "." },
        ],
        [
          { text: "Developed a passive OSINT workbench indexing " },
          { text: "1.88M+ TrustPositif domains", bold: true },
          {
            text: " in SQLite WAL with 12 OSINT tools, a WebGL 3D Syndicate Network Graph, and 3-pass deterministic verification.",
          },
        ],
      ],
      tech: "Python, SQLite WAL, WebGL, OSINT CLI Tooling, Scrapling.",
    },
    {
      title: "Guyub - Community & Campus Event Operations Platform",
      urlDisplay: "guyubapp.web.id",
      urlHref: "https://guyubapp.web.id",
      bullets: [
        [
          {
            text: "Engineered an all-in-one community and campus event operations platform unifying admin, organizer, committee, and attendee workflows with Merkle verification (",
          },
          {
            text: "GDGoC ITB STACK 2026 - Top 20 Best Project & Top Semifinalist",
            bold: true,
          },
          { text: ")." },
        ],
      ],
      tech: "Flutter, Dart, Firebase, Cloud Functions, Firestore, Merkle Proofs.",
    },
    {
      title: "ZAP (Zero Answer Policy) - Socratic AI Math Tutor & 3D Whiteboard",
      urlDisplay: "chatzap.web.id",
      urlHref: "https://chatzap.web.id",
      bullets: [
        [
          {
            text: "Built a Socratic cognitive AI math tutor with a Three.js/WebGL interactive 3D whiteboard and SymPy deterministic verification guiding students step-by-step (",
          },
          { text: "LOGICODIX 2026 - #10 Top Semifinalist", bold: true },
          { text: ")." },
        ],
      ],
      tech: "Next.js, TypeScript, Three.js / WebGL, Python, SymPy.",
    },
    {
      title: "Zaky - Federated Zakat Distribution Verification Network",
      urlDisplay: "zakyapp.vercel.app",
      urlHref: "https://zakyapp.vercel.app",
      bullets: [
        [
          {
            text: "Architected a federated verification network with 4-eyes segregation, append-only hash-chain audit trails, Ed25519 cross-institutional attestation, and a 3D office simulation (",
          },
          { text: "UINIC 8.0 - #9 Top Semifinalist", bold: true },
          { text: ")." },
        ],
      ],
      tech: "Next.js, TypeScript, PostgreSQL, Three.js, Ed25519, Tailwind CSS.",
    },
    {
      title: "Pandu - Web3 Real-World Asset (RWA) Platform",
      urlDisplay: "panduweb3.my.id",
      urlHref: "https://www.panduweb3.my.id",
      bullets: [
        [
          {
            text: "Built a Web3 RWA prototype exploring composable onchain rails for real-world asset accessibility during the Ethereum Jakarta sprint (",
          },
          { text: "ETHJKT Hackathon 2026 - #12 Placement", bold: true },
          { text: ")." },
        ],
      ],
      tech: "TypeScript, Solidity, Viem, Ethereum.",
    },
  ] as CvProject[],
  education: [
    {
      school: "Universitas Indraprasta PGRI (UNINDRA)",
      period: "(July 2024 - September 2028)",
      degreePrefix: "Bachelor of Technology, Informatics Engineering - ",
      metric: "GPA 3.72 / 4.00",
      coursework:
        "Coursework: Java Programming, Database Design, SQL, Backend Development, Object-Oriented Programming (OOP), Data Structures & Algorithms.",
    },
    {
      school: "SMK Negeri 3 Depok",
      period: "(June 2021 - March 2024)",
      degreePrefix: "High School Diploma, Computer and Network Engineering - ",
      metric: "Grade 87 / 100",
      coursework:
        "Coursework: Network Configuration, MikroTik RouterOS, Cisco Packet Tracer, Linux & Windows Administration, HTML/CSS/JS, Java, SQL, Git.",
    },
  ] as CvEducation[],
  competitionsAndCertifications: [
    {
      lead: "Track 1 Participant (Ongoing - Checkpoint #2, NetUID 682)",
      detail: "Bittensor Global Hackathon 2026 (Dec 2026 - Jan 2027) | Project: Vantage",
    },
    {
      lead: "Zama Track Participant (Ongoing)",
      detail: "BNB Privacy Hackathon (Dec 2026 - Jan 2027) | Project: Kerb",
    },
    {
      lead: "Top Final #7 (Score 414.7, Only Solo in Top 10; Final Pending)",
      detail: "IMPHNEN Hackathon 303 | Project: R303 (JUDOLRADAR OS)",
    },
    {
      lead: "Top 20 Best Project & Top Semifinalist",
      detail: "GDGoC ITB STACK 2026 (Bandung) | Project: Guyub",
    },
    {
      lead: "#9 Top Semifinalist",
      detail: "UINIC 8.0 Web Development Competition (Yogyakarta) | Project: Zaky",
    },
    {
      lead: "#10 Top Semifinalist",
      detail: "LOGICODIX 2026 (Surabaya) | Project: ZAP (Zero Answer Policy)",
    },
    {
      lead: "#12 Placement",
      detail: "ETHJKT Hackathon 2026 (Ethereum Jakarta) | Project: Pandu",
    },
    {
      lead: "Speaker, Breaking Into Data & AI",
      detail:
        "Certificate of Appreciation, Dicoding Community Network UNINDRA (Jan 2026)",
    },
    {
      lead: "Belajar Dasar AI",
      detail: "Dicoding Indonesia (Dec 2025 - Dec 2028)",
      links: [
        {
          label: "[Verify]",
          href: "https://www.dicoding.com/certificates/ERZR233GQPYV",
        },
      ],
    },
    {
      lead: "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
      detail: "Microsoft (Jun 2024)",
    },
    {
      lead: "Microsoft Certified: Azure AI Fundamentals",
      detail: "CloudSewa (Jan 2024)",
    },
    {
      lead: "JavaScript (Intermediate & Basic)",
      detail: "HackerRank (Jul 2024)",
      links: [
        {
          label: "[Intermediate]",
          href: "https://www.hackerrank.com/certificates/75328e78dde4",
        },
        {
          label: "[Basic]",
          href: "https://www.hackerrank.com/certificates/cf104734bb0d",
        },
      ],
    },
    {
      lead: "Front End Dev Libraries (Jul 2023) & Responsive Web Design (Jun 2023)",
      detail: "freeCodeCamp",
      links: [
        {
          label: "[Front End]",
          href: "https://www.freecodecamp.org/certification/h1ddd/front-end-development-libraries",
        },
        {
          label: "[RWD]",
          href: "https://www.freecodecamp.org/certification/h1ddd/responsive-web-design",
        },
      ],
    },
    {
      lead: "Ethereum Builder & Arbitrum Builder",
      detail: "HackQuest",
    },
  ] as CvAwardOrCert[],
  skills: [
    {
      category: "Languages",
      items:
        "TypeScript, JavaScript, Python, Rust, Java, Solidity, Dart, PHP, SQL",
    },
    {
      category: "Frontend & Mobile",
      items:
        "Next.js, React, Tailwind CSS, Flutter, Three.js / WebGL, Electron, Kotlin, SCSS/SASS, HTML5",
    },
    {
      category: "Backend & Databases",
      items:
        "Node.js, PostgreSQL, Supabase (Postgres 17 + RLS, Realtime), SQLite WAL, Firebase, REST APIs, Database Design",
    },
    {
      category: "AI & Agents",
      items: "LLMs, RAG, AI Agents, LangChain, Gemini API, SymPy, AI/ML Fundamentals",
    },
    {
      category: "Web3 & Security",
      items:
        "Bittensor (v11 CRv3/Yuma3), Ethereum / EVM, Foundry, Viem, Smart Contracts, ML-DSA-65 PQC, Ed25519, OSINT",
    },
    {
      category: "DevOps & Cloud",
      items:
        "Git, Vercel, AWS, Playwright, Linux & Windows Administration, MikroTik RouterOS",
    },
  ] as CvSkillRow[],
} as const;
