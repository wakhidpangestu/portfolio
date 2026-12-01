"use client";

import { Java } from "@/components/ui/svgs/java";
import {
  siCrewai,
  siDart,
  siElectron,
  siEthereum,
  siFirebase,
  siFlutter,
  siGit,
  siGooglegemini,
  siHuggingface,
  siJavascript,
  siKotlin,
  siLangchain,
  siLinux,
  siMikrotik,
  siNextdotjs,
  siNodedotjs,
  siOpenapiinitiative,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siRust,
  siSass,
  siSolidity,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

const SIMPLE_ICON_MAP: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  Rust: siRust,
  Solidity: siSolidity,
  "Smart Contracts": siSolidity,
  Dart: siDart,
  PHP: siPhp,
  "Next.js": siNextdotjs,
  React: siReact,
  "Tailwind CSS": siTailwindcss,
  Flutter: siFlutter,
  "Three.js": siThreedotjs,
  Electron: siElectron,
  Kotlin: siKotlin,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  SQLite: siSqlite,
  Firebase: siFirebase,
  "REST APIs": siOpenapiinitiative,
  LLMs: siHuggingface,
  RAG: siLangchain,
  "AI Agents": siCrewai,
  LangChain: siLangchain,
  "Gemini API": siGooglegemini,
  "Ethereum / EVM": siEthereum,
  Git: siGit,
  Vercel: siVercel,
  Linux: siLinux,
  MikroTik: siMikrotik,
  "SCSS/SASS": siSass,
};

export function TechIcon({
  name,
  className = "size-[18px] shrink-0",
}: {
  name: string;
  className?: string;
}) {
  if (name === "Java") {
    return <Java className={className} aria-hidden="true" />;
  }

  if (name === "AWS") {
    return (
      <img
        src="/aws.jpg"
        alt=""
        aria-hidden="true"
        className={`${className} rounded-[4px] object-contain`}
      />
    );
  }

  if (name === "Viem") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="#1d1d1f"
        aria-hidden="true"
      >
        <path d="M4 5h3.5L12 15.2 16.5 5H20l-6.5 14h-3L4 5Z" />
      </svg>
    );
  }

  if (name === "Ed25519") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="#0F5C4D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 1 1 8 0v4" />
      </svg>
    );
  }

  const icon = SIMPLE_ICON_MAP[name];
  if (!icon) {
    return (
      <span
        aria-hidden="true"
        className={`${className} inline-flex items-center justify-center rounded-[4px] bg-black/[0.06] text-[10px] font-semibold text-[#1d1d1f]`}
      >
        {name.slice(0, 1)}
      </span>
    );
  }

  const fill =
    icon.hex.toLowerCase() === "000000" || icon.hex.toLowerCase() === "181717"
      ? "#1d1d1f"
      : `#${icon.hex}`;

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={fill}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}
