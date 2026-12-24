import { Icons } from "@/components/icons";
import { HomeIcon, InstagramIcon } from "lucide-react";

export const DATA = {
  name: "Wakhid Pangestu",
  initials: "WP",
  url: "https://www.wakhidpangestu.web.id",
  location: "Jakarta, Indonesia",
  locationLink: "https://www.google.com/maps/place/Jakarta",
  description:
    "Software Engineer, Founder & CTO at ZenLab Studio, and Indonesian Web3 & AI Builder based in Jakarta, Indonesia.",
  summary:
    "I turn ambitious ideas into products people can actually use. As a software engineer and Indonesian Web3 builder, I craft thoughtful interfaces and the systems behind them - from React and Next.js products to smart contracts and onchain experiments. I enjoy working where product craft, AI, and decentralized technology meet, and I learn fastest by shipping with communities and hackathons.",
  avatarUrl: "/me.png",
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "wakhidpangestu1@gmail.com",
    tel: "+6285190615356",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/wakhidpangestu",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/wakhidpangestu",
        icon: Icons.linkedin,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/wakhidpangestu/",
        icon: InstagramIcon,
        navbar: true,
      },
      Email: {
        name: "Send email",
        url: "mailto:wakhidpangestu1@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  skillGroups: [
    {
      title: "Frontend, Mobile & Desktop",
      skills: ["TypeScript", "React.js", "Next.js", "Tailwind CSS", "Flutter", "Kotlin", "Electron"],
    },
    {
      title: "Systems & Backend",
      skills: ["Rust", "Java", "Node.js", "Python", "PostgreSQL"],
    },
    {
      title: "Web3 & AI",
      skills: ["Bittensor", "Solidity", "Viem", "AI Agents"],
    },
  ],
  web3Highlights: [
    {
      title: "First Web3 Hackathon",
      meta: "Offline · Ethereum Jakarta",
      description:
        "Joined an in-person Web3 hackathon hosted by the Ethereum Jakarta community, building and learning alongside fellow builders.",
    },
  ],
  projects: [
    {
      title: "Vantage",
      dates: "Bittensor Testnet · NetUID 682",
      description:
        "Decentralized cybersecurity subnet live on Bittensor Testnet (NetUID 682, commit_reveal, yuma3, liquid_alpha=True). Pairs a Hybrid Rust-First Runtime (rust/ Cargo workspace compiling to vantage.exe) and thin Python Bittensor v11 / Playwright bridge with a 6-job zero-skip CI, live RPC firewall (/v1/rpc), Chrome MV3 extension, Telegram Guard Bot (@vantage_subnet_bot), and web app.",
      tags: ["Rust", "Python", "Bittensor v11", "Playwright", "Foundry", "Chrome MV3", "Next.js"],
      image: "/vantage.svg",
      github: "https://github.com/wakhidpangestu/vantage-subnet",
      website: "https://vantage-subnet.vercel.app",
    },
    {
      title: "Kerb",
      dates: "BNB Privacy Hackathon · Zama Track",
      description:
        "Privacy-preserving security architecture for autonomous AI Agents (ERC-8004 / B402) on BNB Smart Chain combining a Blind FHE Policy Firewall, Post-Quantum W-OTS+ Guardian, Noir ZK Vendor Gate, RIP-7212 Passkey, and an ERC-7984 cUSDT Vault.",
      tags: ["Zama FHEVM", "Noir ZK", "Solidity", "Hardhat", "W-OTS+ PQC", "RIP-7212", "ERC-7984"],
      image: "/kerb.png",
    },
    {
      title: "Payung ZEC",
      dates: "BNB Privacy Hackathon · ZEC Track",
      description:
        "Weekly price protection for ZEC holders that keeps the size of their position private: a zero-knowledge proof separates the ticket purchase from the payout. Prototype on BSC Testnet with test money and a test price, unaudited.",
      tags: ["Solidity", "Semaphore ZK", "Foundry", "Zcash", "Pyth", "viem"],
      image: "/payung.svg",
      github: "https://github.com/wakhidpangestu/payung-zec",
      website: "https://payung-zec.vercel.app",
    },
    {
      title: "KawanKampus",
      dates: "Campus Marketplace · Unindra",
      description:
        "AI Agent + Peer Worker campus services marketplace for Unindra students with dual fulfillment: Track A AI-automated digital workflows (design, reels, summaries, templates) and Track B 12-digit NPM-verified peer services (tutoring, code and data mentoring, proofreading, campus logistics). Built with QRIS Escrow, Coin Economy, and iOS 26 Liquid Glass UI.",
      tags: ["Next.js 15", "Supabase", "Postgres RLS", "QRIS Escrow", "Liquid Glass UI", "Vitest", "Playwright"],
      image: "/kawankampus.svg",
      github: "https://github.com/wakhidpangestu/kawankampus",
    },
    {
      title: "Teknify",
      dates: "Planned MVP · Q1 2027",
      description:
        "Vertically integrated managed marketplace for home and office mechanical and IT services (Track A: IT laptop and PC B2B maintenance; Track B: AC service and recurring preventive care), combining a free 1-month technician bootcamp (Junior Certified to Full Certified after 30 to 40 orders) with B2C on-demand and B2B retainers, escrow, photo before-after SOP, and 7 to 30 day in-app warranty.",
      tags: ["Next.js PWA", "Supabase", "PostgreSQL", "QRIS Escrow", "WhatsApp Business"],
      image: "/teknify.svg",
    },
    {
      title: "ZAP (Zero Answer Policy)",
      dates: "LOGICODIX 2026 · #10 Top Semifinalist",
      description:
        "Socratic cognitive AI math tutor and real-time 3D interactive whiteboard powered by Three.js/WebGL and SymPy deterministic verification-guiding students to discover solutions instead of giving away answers.",
      tags: ["Next.js", "TypeScript", "Three.js", "Python", "SymPy", "AI Tutor"],
      image: "/zap.png",
      github: "https://github.com/wakhidpangestu/ZAP",
      website: "https://chatzap.web.id",
    },
    {
      title: "Zaky",
      dates: "UINIC 8.0 · #9 Top Semifinalist",
      description:
        "Federated zakat distribution verification network featuring 4-eyes segregation, append-only hash-chain audit trails, Ed25519 cross-institutional cryptographic attestation, and an interactive 3D office simulation.",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Three.js", "Ed25519", "Tailwind CSS"],
      image: "/zaky.svg",
      github: "https://github.com/wakhidpangestu/zaky",
      website: "https://zakyapp.vercel.app",
    },
    {
      title: "Guyub",
      dates: "GDGoC ITB STACK 2026 · Top 20 Best Project & Top Semifinalist",
      description:
        "All-in-one event operations platform for communities and campus organizations unifying admin, organizer, committee, and attendee workflows in a single Flutter Web & Firebase application. Top 20 Best Project and Top Semifinalist at GDGoC ITB STACK 2026.",
      tags: ["Flutter", "Dart", "Firebase", "Cloud Functions", "Firestore"],
      image: "/guyub.png",
      github: "https://github.com/wakhidpangestu/guyub",
      website: "https://guyubapp.web.id",
    },
    {
      title: "Pandu",
      dates: "ETHJKT Hackathon · #12 · 2026",
      description:
        "A Web3 real-world asset (RWA) project built during ETHJKT. Pandu explores how onchain rails can make real-world assets easier to access and use.",
      tags: ["Web3", "RWA", "Ethereum", "Hackathon"],
      image: "/pandu.png",
      github: "https://github.com/PANDUWEB3/pandu",
      website: "https://www.panduweb3.my.id",
    },
  ],
  hackathons: [
    {
      title: "Bittensor Global Hackathon 2026",
      location: "Global (Online)",
      dates: "Track 1 · Ongoing (Checkpoint #2) · Dec 2026 - Jan 2027",
      logoUrl: "/bittensor.svg",
      description:
        "Building Vantage (Subnet 682 live on Testnet), a Hybrid Rust + Python Bittensor v11 geo-vantage threat and anti-cloaking cybersecurity subnet with Hard Gate rewards, /24 Sybil defense, and pre-click drainer intelligence.",
      github: "https://github.com/wakhidpangestu/vantage-subnet",
    },
    {
      title: "BNB Privacy Hackathon (Zama Track)",
      location: "Global (Online)",
      dates: "Ongoing · Dec 2026 - Jan 2027",
      logoUrl: "/bnbchain.svg",
      description:
        "Building Kerb on BNB Smart Chain, combining a Blind FHE Policy Firewall, Post-Quantum W-OTS+ Guardian, Noir ZK Vendor Gate, and ERC-7984 confidential vault for autonomous AI agents.",
    },
    {
      title: "IMPHNEN Hackathon 303",
      location: "Indonesia (Online)",
      dates: "Top Final #7 (Fase 2, Skor 414.7) · Only Solo in Top 10 · Final Pending",
      logoUrl: "/imphnen.png",
      description:
        "Built R303 (JUDOLRADAR OS), a passive cyber OSINT and anti-judol workbench indexing 1.88M+ TrustPositif domains. Ranked #7 in Fase 2 (414.7) as the only solo entry in the Top 10 of 40 advancing teams; final winner announcement pending.",
      github: "https://github.com/wakhidpangestu/R303",
    },
    {
      title: "GDGoC ITB STACK 2026",
      location: "Bandung, Indonesia",
      dates: "Top 20 Best Project · Top Semifinalist · 2026",
      logoUrl: "/gdg.svg",
      description:
        "Built Guyub, an all-in-one event operations platform for communities and campus organizations using Flutter Web and Firebase, earning Top 20 Best Project and Top Semifinalist.",
      github: "https://github.com/wakhidpangestu/guyub",
    },
    {
      title: "UINIC 8.0 - Web Development Competition",
      location: "Yogyakarta, Indonesia",
      dates: "#9 Top Semifinalist · 2026",
      logoUrl: "/uinic.svg",
      description:
        "Led team Veritas to build Zaky, a federated zakat distribution verification network with 4-eyes segregation, append-only hash-chain audit trails, Ed25519 attestation, and an interactive 3D office simulation.",
      github: "https://github.com/wakhidpangestu/zaky",
    },
    {
      title: "LOGICODIX 2026",
      location: "Surabaya, Indonesia",
      dates: "#10 Top Semifinalist · 2026",
      logoUrl: "/logicodix.png",
      description:
        "Built ZAP (Zero Answer Policy) with team unindra_coders-a Socratic cognitive AI math tutor and real-time 3D interactive whiteboard powered by Three.js/WebGL and SymPy deterministic verification.",
      github: "https://github.com/wakhidpangestu/ZAP",
    },
    {
      title: "ETHJKT Hackathon",
      location: "Jakarta, Indonesia",
      dates: "#12 · Ethereum Jakarta · 2026",
      logoUrl: "/ethjkt.jpg",
      description:
        "Built Pandu, a Web3 RWA project, alongside other Indonesian builders. The weekend was a focused sprint of product thinking, rapid prototyping, and sharing ideas with the local Ethereum community.",
      github: "https://github.com/wakhidpangestu",
    },
  ],
  work: [
    {
      company: "ZenLab Studio",
      location: "Jakarta, Indonesia",
      title: "Founder, CTO & Software Engineer",
      start: "August 2023",
      end: "Present",
      highlights: [
        "Founded a SaaS startup and software engineering studio building custom business software and digital products for UMKM through enterprise clients.",
        "Architected and shipped end-to-end web applications, SaaS platforms, Admin OS, Gemini AI workflows, and APIs using TypeScript, React, Next.js, Node.js, and Supabase.",
        "Expanded into hardware services through Teknify.id, a home-service division providing on-demand gadget diagnostics, repair, and maintenance.",
        "Led product strategy, system architecture, engineering execution, deployment, and client operations.",
      ],
    },
    {
      company: "Dicoding Community Network UNINDRA",
      location: "Jakarta, Indonesia",
      title: "Technical Mentor (AI Engineer Path)",
      start: "November 2025",
      end: "May 2026",
      highlights: [
        "Mentored participants across the AI Engineer learning path covering Python, AI/ML fundamentals, LLMs, RAG, AI Agents, LangChain, and practical API integration.",
        "Served as technical speaker for Breaking Into Data & AI (January 2026).",
      ],
    },
    {
      company: "CV. Fenta Mitra Teknologi",
      location: "Pancoran Mas, Depok",
      title: "IT Support Technician",
      start: "January 2023",
      end: "May 2023",
      highlights: [
        "Installed and configured Windows operating systems across 30+ organizational workstations and executed preventive maintenance checks.",
        "Diagnosed hardware, software, local network, printer, and peripheral issues to maintain workstation uptime.",
        "Assisted with Active Directory account administration, OS deployments, software updates, and support documentation.",
      ],
    },
  ],
  education: [
    {
      school: "Universitas Indraprasta PGRI (UNINDRA)",
      degree: "Bachelor of Technology, Informatics Engineering",
      href: "https://www.unindra.ac.id/",
      logoUrl: "/unindra.png",
      start: "July 2024",
      end: "September 2028",
      detail: "GPA: 3.72",
      coursework:
        "Java Programming, Database Design, SQL, Backend Development, Object-Oriented Programming, Data Structures & Algorithms",
    },
    {
      school: "SMK Negeri 3 Depok",
      degree: "High School Diploma, Computer and Network Engineering",
      href: "https://www.smkn3depok.sch.id/",
      logoUrl: "/1643812092153.jpg",
      start: "June 2021",
      end: "March 2024",
      detail: "Grade: 87",
      coursework:
        "Network Configuration, MikroTik RouterOS, Cisco Packet Tracer, Linux & Windows Administration, HTML / CSS / JavaScript, Java, SQL, Git",
    },
  ],
  certifications: [
    { name: "Ethereum Builder", issuer: "HackQuest", date: "" },
    { name: "Arbitrum Builder", issuer: "HackQuest", date: "" },
    { name: "Microsoft Certified: Azure AI Fundamentals", issuer: "CloudSewa", date: "January 2024" },
    { name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals", issuer: "Microsoft", date: "June 2024" },
    { name: "Certificate of Appreciation - Speaker, Breaking Into Data & AI", issuer: "Dicoding Community Network UNINDRA", date: "January 2026" },
    { name: "Belajar Dasar AI", issuer: "Dicoding Indonesia", date: "December 2025 - expires December 2028" },
  ],
} as const;
