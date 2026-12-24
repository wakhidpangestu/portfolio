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
  images?: { src: string; alt: string }[];
  tech: string[];
}

export interface ProjectPaper {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  iconFit?: "cover" | "contain";
  iconPlain?: boolean;
  badge?: string;
  website?: string;
  github?: string;
  papers?: ProjectPaper[];
  tags: string[];
}

export interface CompetitionItem {
  title: string;
  placement: string;
  project: string;
  href?: string;
  logo: string;
  logoFit?: "cover" | "contain";
}

export type StatIconName = "trophy" | "graduation" | "calendar" | "medal";

export interface StatItem {
  icon: StatIconName;
  value: string;
  label: string;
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
      { text: "Forward-deployed 0-to-1 engineer building production AI systems, web apps, and Web3 infrastructure. Founder & CTO at " },
      { text: "ZenLab Studio", icon: "/zenlab.svg", iconAlt: "ZenLab Studio", href: "https://zenlabstudio.biz.id" },
      { text: " and AI Technical Mentor at " },
      { text: "Dicoding UNINDRA", icon: "/dicoding.png", iconAlt: "Dicoding Community Network UNINDRA" },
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
    { name: "Vantage (Bittensor)", src: "/vantage.svg", fit: "cover" as const },
    { name: "Kerb", src: "/kerb.png", fit: "cover" as const },
    { name: "Payung ZEC", src: "/payung.svg", fit: "cover" as const },
    { name: "KawanKampus", src: "/kawankampus.svg", fit: "cover" as const },
    { name: "Teknify", src: "/teknify.svg", fit: "cover" as const },
    { name: "GDGoC ITB STACK 2026", src: "/gdg.svg", fit: "contain" as const },
    { name: "ZAP (Zero Answer Policy)", src: "/zap.png", fit: "cover" as const },
    { name: "Zaky", src: "/zaky.svg", fit: "cover" as const },
    { name: "Guyub", src: "/guyub.png", fit: "cover" as const },
    { name: "Pandu Web3", src: "/pandu.png", fit: "cover" as const },
    { name: "R303 (JUDOLRADAR OS)", src: "/r303.svg", fit: "cover" as const },
    { name: "LOGICODIX 2026", src: "/logicodix.png", fit: "contain" as const },
    { name: "UINIC 8.0", src: "/uinic.svg", fit: "cover" as const },
    { name: "ETHJKT Hackathon", src: "/ethjkt.jpg", fit: "cover" as const },
  ],
  workedIn: [
    { name: "ZenLab Studio", logo: "/zenlab.svg", fit: "cover" as const },
    { name: "Dicoding UNINDRA", logo: "/dicoding.png", fit: "contain" as const },
    { name: "Teknify.id", logo: "/teknify.svg", fit: "cover" as const },
    { name: "Ethereum Jakarta", logo: "/ethjkt.jpg", fit: "cover" as const },
    { name: "GDGoC ITB", logo: "/gdg.svg", fit: "contain" as const },
    { name: "UNINDRA", logo: "/unindra.png", fit: "contain" as const },
    { name: "CV. Fenta Mitra Teknologi", logo: "/fenta.svg", fit: "cover" as const },
  ],
  about: {
    heading: "Building full-stack, AI, and Web3 products",
    pillars: [
      {
        title: "Forward-deployed 0-to-1 engineering",
        icon: "/zenlab.svg",
        iconFit: "cover" as const,
        segments: [
          { text: "I operate in a " },
          { text: "Forward-Deployed Engineering (FDE) style", bold: true },
          { text: ", taking ambiguous real-world problems from 0-to-1 into shipped production systems with " },
          { text: "2+ years of hands-on experience", bold: true },
          { text: ". As Founder & CTO of " },
          { text: "ZenLab Studio", icon: "/zenlab.svg", iconAlt: "ZenLab Studio", href: "https://zenlabstudio.biz.id" },
          { text: ", I architect full-stack web apps, custom Admin OS dashboards, Gemini AI workflows, and real-time Supabase/PostgreSQL systems. Open to " },
          { text: "Forward Deployed Engineer (FDE)", bold: true },
          { text: ", " },
          { text: "Founding Engineer", bold: true },
          { text: ", or " },
          { text: "AI Systems Engineer (MTS-track)", bold: true },
          { text: " roles." },
        ] as RichTextSegment[],
      },
      {
        title: "Competing in national hackathons",
        icon: "/gdg.svg",
        iconFit: "contain" as const,
        segments: [
          { text: "I thrive under tight sprint deadlines, placing in the " },
          { text: "top ranks across national competitions", bold: true },
          { text: ": " },
          { text: "GDGoC ITB STACK", icon: "/gdg.svg", iconAlt: "GDGoC ITB" },
          { text: " (Top 20 Best Project), " },
          { text: "IMPHNEN 303", icon: "/imphnen.png", iconAlt: "IMPHNEN Hackathon 303" },
          { text: " (#7 Fase 2, only solo in Top 10, final pending), " },
          { text: "UINIC 8.0", icon: "/uinic.svg", iconAlt: "UINIC 8.0" },
          { text: " (#9), " },
          { text: "LOGICODIX", icon: "/logicodix.png", iconAlt: "LOGICODIX" },
          { text: " (#10), and " },
          { text: "ETHJKT", icon: "/ethjkt.jpg", iconAlt: "ETHJKT" },
          { text: " (#12), spanning AI tutoring, cyber OSINT, cryptographic audit trails, event ops, and Web3 RWAs." },
        ] as RichTextSegment[],
      },
      {
        title: "Mentoring AI builders",
        icon: "/dicoding.png",
        iconFit: "contain" as const,
        segments: [
          { text: "At " },
          { text: "Dicoding Community Network UNINDRA", bold: true, icon: "/dicoding.png", iconAlt: "Dicoding" },
          { text: ", I mentor students through the AI Engineer path covering Python, LLMs, RAG, AI Agents, and LangChain, and spoke at " },
          { text: "Breaking Into Data & AI", bold: true },
          { text: " to help peers bridge fundamentals with real-world shipping." },
        ] as RichTextSegment[],
      },
    ],
    stats: [
      { icon: "trophy", value: "4x", label: "National top semifinals" },
      { icon: "graduation", value: "10", label: "Verified credentials" },
      { icon: "calendar", value: "2+", label: "Years of experience" },
    ] as StatItem[],
  },
  trackRecordStats: [
    { icon: "trophy", value: "3x", label: "Hackathon wins" },
    { icon: "medal", value: "1", label: "First-place award" },
    { icon: "calendar", value: "2+", label: "Years of experience" },
  ] as StatItem[],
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
          { text: ", and automated proposal and demo pipelines using Next.js, TypeScript, Supabase Postgres 17 + RLS, Supabase Realtime, and Vercel." },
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
      images: [
        {
          src: "/experience/zenlab-1.jpg",
          alt: "ZenLab Studio Admin OS real-time dashboard on MacBook",
        },
        {
          src: "/experience/zenlab-2.jpg",
          alt: "Building ZenLab Studio analytics and client products on MacBook",
        },
        {
          src: "/experience/zenlab-3.png",
          alt: "ZenLab Studio production website and custom bio-link hub showcase",
        },
      ],
      tech: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Node.js", "Supabase", "PostgreSQL", "Gemini API", "Vercel"],
    },
    {
      company: "Dicoding Community Network UNINDRA",
      role: "Technical Mentor (AI Engineer Path)",
      period: "Nov 2025 - May 2026",
      logo: "/dicoding.png",
      logoFit: "contain",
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
      images: [
        {
          src: "/experience/dicoding-speaker.jpg",
          alt: "Speaker certificate for Breaking Into Data & AI (AI Engineer Path, Jan 2026) at Dicoding Community Network UNINDRA",
        },
        {
          src: "/experience/dicoding-builder.jpg",
          alt: "Community Builder Certificate of Appreciation (Nov 2025) from Dicoding Community Network UNINDRA",
        },
      ],
      tech: ["Python", "LLMs", "RAG", "AI Agents", "LangChain", "REST APIs"],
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
          { text: " and executed preventive maintenance and system health checks." },
        ],
        [
          { text: "Diagnosed and resolved hardware, software, local network, printer, and peripheral connectivity issues to maintain workstation uptime." },
        ],
        [
          { text: "Assisted with Active Directory user account administration, OS deployments, software updates, and technical support documentation." },
        ],
      ],
      images: [
        {
          src: "/experience/fenta-2.jpg",
          alt: "Laptop hardware disassembly and diagnostics at CV. Fenta Mitra Teknologi",
        },
        {
          src: "/experience/fenta-3.jpg",
          alt: "Motherboard and BGA rework workstation inspection at CV. Fenta Mitra Teknologi",
        },
        {
          src: "/experience/fenta-1.jpg",
          alt: "Internship completion certificate handover at CV. Fenta Mitra Teknologi",
        },
      ],
      tech: ["Linux", "MikroTik", "Git"],
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: "vantage",
      name: "Vantage",
      tagline: "Geo-vantage anti-cloaking & drainer intel subnet on Bittensor.",
      description:
        "Decentralized cybersecurity subnet live on Bittensor Testnet (NetUID 682, commit_reveal, yuma3, liquid_alpha=True). Pairs a Hybrid Rust-First Runtime (rust/ Cargo workspace compiling to vantage.exe) and thin Python Bittensor v11 / Playwright bridge with a 6-job zero-skip CI (python, bittensor-v11, browser-prober, web, foundry, rust). Ships a live RPC firewall (/v1/rpc), Chrome MV3 extension, Telegram Guard Bot (@vantage_subnet_bot), and web app.",
      icon: "/vantage.svg",
      iconFit: "cover",
      badge: "Bittensor Testnet · NetUID 682",
      website: "https://vantage-subnet.vercel.app",
      github: "https://github.com/wakhidpangestu/vantage-subnet",
      tags: ["Rust", "Python", "Bittensor v11", "Playwright", "Foundry", "Chrome MV3", "Next.js"],
    },
    {
      id: "kerb",
      name: "Kerb",
      tagline: "Blind FHE policy firewall & PQ vault for autonomous AI agents.",
      description:
        "Privacy-preserving security architecture for autonomous AI Agents (ERC-8004 / B402) on BNB Smart Chain. Combines a Blind FHE Policy Firewall, Post-Quantum W-OTS+ Guardian, Noir ZK Vendor Gate, RIP-7212 Passkey authentication, and an ERC-7984 cUSDT Vault.",
      icon: "/kerb.png",
      iconFit: "cover",
      badge: "BNB Privacy Hackathon · Zama Track",
      papers: [
        { label: "English Version (EN)", href: "/papers/kerb-paper-en.pdf" },
        { label: "Bahasa Indonesia (ID)", href: "/papers/kerb-paper-id.pdf" },
      ],
      tags: ["Zama FHEVM", "Noir ZK", "Solidity", "Hardhat", "W-OTS+ PQC", "RIP-7212", "ERC-7984", "MCP / B402"],
    },
    {
      id: "payung-zec",
      name: "Payung ZEC",
      tagline: "Private weekly price protection for ZEC holders.",
      description:
        "Weekly price protection for ZEC holders that keeps the size of their position private: a zero-knowledge proof separates the ticket purchase from the payout. Prototype on BSC Testnet with test money and a test price, unaudited.",
      icon: "/payung.svg",
      iconFit: "cover",
      badge: "BNB Privacy Hackathon · ZEC Track",
      website: "https://payung-zec.vercel.app",
      github: "https://github.com/wakhidpangestu/payung-zec",
      tags: ["Solidity", "Semaphore ZK", "Foundry", "Zcash", "Pyth", "viem"],
    },
    {
      id: "kawankampus",
      name: "KawanKampus",
      tagline: "AI Agent + NPM-verified peer campus services marketplace.",
      description:
        "AI Agent + Peer Worker campus services marketplace for Unindra students featuring dual fulfillment: Track A AI-automated digital workflows (design, reels, summaries, templates) and Track B 12-digit NPM-verified peer services (tutoring, code and data mentoring, proofreading, campus logistics). Built with QRIS Escrow, Coin Economy, and an iOS 26 Liquid Glass UI.",
      icon: "/kawankampus.svg",
      iconFit: "cover",
      badge: "Campus Marketplace · Unindra",
      github: "https://github.com/wakhidpangestu/kawankampus",
      tags: ["Next.js 15", "Supabase", "Postgres RLS", "QRIS Escrow", "Liquid Glass UI", "Vitest", "Playwright"],
    },
    {
      id: "teknify",
      name: "Teknify",
      tagline: "Managed marketplace for mechanical & IT services (Q1 2027).",
      description:
        "Vertically integrated managed marketplace for home and office mechanical and IT services (Track A: IT laptop and PC B2B maintenance; Track B: AC service and recurring preventive care). Combines a free 1-month technician bootcamp (Junior Certified upgrading to Full Certified after 30 to 40 orders) with B2C on-demand and B2B retainer contracts, escrow, photo before-after SOP, and 7 to 30 day in-app warranty. Planned Q1 2027 launch (teknify.web.id to teknify.id).",
      icon: "/teknify.svg",
      iconFit: "cover",
      badge: "Planned MVP · Q1 2027",
      tags: ["Next.js PWA", "Supabase", "PostgreSQL", "QRIS Escrow", "WhatsApp Business"],
    },
    {
      id: "zenlab-studio",
      name: "ZenLab Studio",
      tagline: "SaaS studio platform, Admin OS, Gemini AI & Realtime CRM.",
      description:
        "Official production platform for ZenLab Studio featuring an editorial agency storefront, internal Admin OS, Ask AI Gemini assistant, live Google Calendar sync, Supabase Realtime lead & proposal pipelines, and a companion monochrome bio-link hub at link.zenlabstudio.biz.id.",
      icon: "/zenlab.svg",
      iconFit: "cover",
      badge: "Production Live",
      website: "https://zenlabstudio.biz.id",
      tags: ["Next.js", "TypeScript", "Supabase", "Gemini API", "Tailwind CSS", "Vercel"],
    },
    {
      id: "r303",
      name: "R303 (JUDOLRADAR OS)",
      tagline: "Passive OSINT radar & 3D syndicate graph for anti-judol.",
      description:
        "Cyber OSINT and anti-illegal-gambling intelligence workbench indexing 1.88M+ TrustPositif domains in SQLite WAL with 12 interactive OSINT tools, a WebGL 3D Syndicate Network Graph, and 3-pass deterministic verification. Ranked Top Final #7 in Fase 2 (Score 414.7) as the only solo entry in the Top 10 out of 40 advancing teams; final winner announcement pending.",
      icon: "/r303.svg",
      iconFit: "cover",
      badge: "IMPHNEN Hackathon 303 · #7 Fase 2 (Only Solo in Top 10 · Final Pending)",
      github: "https://github.com/wakhidpangestu/R303",
      tags: ["Python", "SQLite WAL", "WebGL", "OSINT", "Scrapling"],
    },
    {
      id: "guyub",
      name: "Guyub",
      tagline: "Community & campus event operations with Merkle proof.",
      description:
        "All-in-one event operations and transparent community platform unifying admin, organizer, committee, and attendee workflows with Merkle certificate verification across web and mobile. Selected among Top 20 Best Projects and Top Semifinalists at GDGoC ITB STACK 2026.",
      icon: "/guyub.png",
      iconFit: "cover",
      badge: "GDGoC ITB STACK 2026 · Top 20 Best Project & Top Semifinalist",
      website: "https://guyubapp.web.id",
      github: "https://github.com/wakhidpangestu/guyub",
      tags: ["Flutter", "Dart", "Firebase", "Cloud Functions", "Firestore"],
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
      id: "zap",
      name: "ZAP (Zero Answer Policy)",
      tagline: "Socratic AI math tutor and real-time 3D whiteboard.",
      description:
        "Socratic cognitive AI math tutor and real-time 3D interactive whiteboard powered by Three.js/WebGL and SymPy deterministic verification, guiding students to discover solutions step by step instead of handing out answers.",
      icon: "/zap.png",
      iconFit: "cover",
      badge: "LOGICODIX 2026 · #10 Top Semifinalist",
      website: "https://chatzap.web.id",
      github: "https://github.com/wakhidpangestu/ZAP",
      tags: ["Next.js", "TypeScript", "Three.js", "Python", "SymPy", "AI Tutor"],
    },
    {
      id: "pandu",
      name: "Pandu",
      tagline: "Web3 real-world asset (RWA) rails on Ethereum.",
      description:
        "A Web3 real-world asset (RWA) prototype built during ETHJKT exploring how onchain rails can make real-world assets more accessible, transparent, and composable.",
      icon: "/pandu.png",
      iconFit: "cover",
      badge: "ETHJKT Hackathon 2026 · #12",
      website: "https://www.panduweb3.my.id",
      github: "https://github.com/PANDUWEB3/pandu",
      tags: ["Web3", "RWA", "Solidity", "Viem", "Ethereum"],
    },
  ] as ProjectItem[],
  competitions: [
    {
      title: "Bittensor Global Hackathon 2026",
      placement: "Track 1 · Ongoing (Checkpoint #2) · Dec 2026 - Jan 2027",
      project: "Vantage (Subnet 682 · Rust + Python v11)",
      href: "https://vantage-subnet.vercel.app",
      logo: "/bittensor.svg",
      logoFit: "cover",
    },
    {
      title: "BNB Privacy Hackathon (Zama Track)",
      placement: "Ongoing · Dec 2026 - Jan 2027",
      project: "Kerb (FHE Firewall, W-OTS+, Noir ZK, ERC-7984)",
      logo: "/bnbchain.svg",
      logoFit: "cover",
    },
    {
      title: "BNB Privacy Hackathon (ZEC Track)",
      placement: "Ongoing · Dec 2026 - Jan 2027",
      project: "Payung ZEC (Semaphore ZK, Solidity, Zcash)",
      href: "https://payung-zec.vercel.app",
      logo: "/bnbchain.svg",
      logoFit: "cover",
    },
    {
      title: "IMPHNEN Hackathon 303",
      placement: "Top Final #7 (Fase 2, Skor 414.7) · Only Solo in Top 10 · Final Pending",
      project: "R303 / JUDOLRADAR OS",
      href: "https://github.com/wakhidpangestu/R303",
      logo: "/imphnen.png",
      logoFit: "cover",
    },
    {
      title: "GDGoC ITB STACK 2026",
      placement: "Top 20 Best Project · Top Semifinalist · Bandung",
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
      logo: "/uinic.svg",
      logoFit: "cover",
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
      logo: "/ethjkt.jpg",
      logoFit: "cover",
    },
  ] as CompetitionItem[],
  certifications: [
    {
      title: "Belajar Dasar AI",
      issuer: "Dicoding Indonesia",
      date: "Dec 2025 - Dec 2028",
      verifyUrl: "https://www.dicoding.com/certificates/ERZR233GQPYV",
      logo: "/dicoding.png",
      logoFit: "contain",
    },
    {
      title: "Speaker: Breaking Into Data & AI",
      issuer: "Dicoding Community Network UNINDRA",
      date: "Jan 2026",
      logo: "/dicoding.png",
      logoFit: "contain",
    },
    {
      title: "Microsoft Certified: Security, Compliance & Identity",
      issuer: "Microsoft",
      date: "Jun 2024",
      logo: "/microsoft.svg",
      logoFit: "cover",
    },
    {
      title: "Microsoft Certified: Azure AI Fundamentals",
      issuer: "CloudSewa",
      date: "Jan 2024",
      logo: "/microsoft.svg",
      logoFit: "cover",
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
      logoFit: "contain",
    },
    {
      title: "Arbitrum Builder",
      issuer: "HackQuest",
      date: "Web3 Credential",
      logo: "/hackquest.svg",
      logoFit: "contain",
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
      items: ["Bittensor", "Ethereum / EVM", "Viem", "Smart Contracts", "Ed25519"],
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
        { text: "Dicoding Community Network UNINDRA", bold: true, icon: "/dicoding.png", iconAlt: "Dicoding" },
        { text: " and national hackathon builder shipping full-stack, AI, and Web3 software." },
      ],
      highlightsLabel: "Coursework & Highlights",
      highlights: [
        { label: "GDGoC ITB STACK", detail: "Top 20 Best Project", icon: "/gdg.svg" },
        { label: "IMPHNEN 303", detail: "#7 Fase 2 (Solo Top 10, Pending)", icon: "/imphnen.png" },
        { label: "UINIC 8.0", detail: "#9 Top Semifinalist", icon: "/uinic.svg" },
        { label: "LOGICODIX 2026", detail: "#10 Top Semifinalist", icon: "/logicodix.png" },
        { label: "ETHJKT", detail: "#12 Placement", icon: "/ethjkt.jpg" },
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
