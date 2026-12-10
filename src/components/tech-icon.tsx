"use client";

import { Java } from "@/components/ui/svgs/java";
import {
  siDart,
  siElectron,
  siFirebase,
  siFlutter,
  siGit,
  siJavascript,
  siKotlin,
  siLangchain,
  siLinux,
  siMikrotik,
  siNextdotjs,
  siNodedotjs,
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
  LangChain: siLangchain,
  Git: siGit,
  Vercel: siVercel,
  Linux: siLinux,
  MikroTik: siMikrotik,
  "SCSS/SASS": siSass,
};

export function TechIcon({
  name,
  className = "size-4 shrink-0",
}: {
  name: string;
  className?: string;
}) {
  if (name === "Java") {
    return <Java className={className} aria-hidden="true" />;
  }

  if (name === "AWS") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M6.8 11.4c0 .5.1.9.3 1.2.1.2.1.3 0 .4l-.8.5c-.1.1-.3.1-.4 0-.3-.3-.5-.7-.7-1.1-.6.8-1.5 1.2-2.5 1.2-1.2 0-2-.8-2-2 0-1.3.9-2.1 2.5-2.1.6 0 1.2.1 1.7.3v-.6c0-.9-.4-1.3-1.4-1.3-.6 0-1.2.2-1.7.4-.2.1-.3 0-.3-.2v-.6c0-.2.1-.3.2-.4.7-.3 1.5-.5 2.3-.5 1.7 0 2.6.8 2.6 2.5v2.3Zm-2.1.8c.5 0 .9-.2 1.2-.6.2-.3.3-.7.3-1.2v-.3c-.4-.1-.9-.2-1.3-.2-.9 0-1.4.4-1.4 1.1 0 .7.4 1.2 1.2 1.2Z"
          fill="#232F3E"
        />
        <path
          d="M10.4 13.4c-.2 0-.3-.1-.4-.3L8 7.4c-.1-.2 0-.4.2-.4h1c.2 0 .3.1.4.3l1.2 4.3 1.1-4.3c.1-.2.2-.3.4-.3h.8c.2 0 .3.1.4.3l1.1 4.4 1.2-4.4c.1-.2.2-.3.4-.3h.9c.2 0 .3.2.2.4l-2 5.7c-.1.2-.2.3-.4.3h-.9c-.2 0-.3-.1-.4-.3L12.5 9l-1.1 4.1c-.1.2-.2.3-.4.3h-.6Z"
          fill="#232F3E"
        />
        <path
          d="M20.3 13.6c-.8 0-1.6-.2-2.2-.5-.2-.1-.2-.2-.2-.4v-.6c0-.2.1-.3.3-.2.6.3 1.3.5 2 .5.8 0 1.3-.3 1.3-.8 0-.4-.3-.6-1-.8l-1.1-.3c-1.1-.3-1.6-.9-1.6-1.8 0-1.2 1-2 2.5-2 .7 0 1.4.1 1.9.4.2.1.2.2.2.4v.6c0 .2-.1.3-.3.2-.5-.2-1.1-.4-1.7-.4-.7 0-1.2.3-1.2.8 0 .4.3.6 1 .8l1.1.3c1.1.3 1.6.9 1.6 1.8 0 1.2-1 2-2.6 2Z"
          fill="#232F3E"
        />
        <path
          d="M3.2 16.4c2.8 1.9 6.2 2.8 9.4 2.8 2.9 0 5.9-.8 8.3-2.1.3-.2.6.2.3.5-2.3 1.8-5.4 2.8-8.7 2.8-3.6 0-7.1-1.2-9.6-3.4-.3-.2 0-.8.3-.6Z"
          fill="#FF9900"
        />
        <path
          d="M20.2 15.8c.5-.2 1.8-.4 2.2.1.3.4-.1 1.6-.5 2.2-.2.2-.4.1-.3-.2.2-.5.5-1.4.3-1.6-.2-.3-1-.2-1.6-.1-.2 0-.3-.2-.1-.4Z"
          fill="#FF9900"
        />
      </svg>
    );
  }

  if (name === "LLMs") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M12 2.5 14.3 9.7 21.5 12 14.3 14.3 12 21.5 9.7 14.3 2.5 12 9.7 9.7 12 2.5Z"
          fill="#6366F1"
        />
        <circle cx="19" cy="5.5" r="1.5" fill="#A5B4FC" />
        <circle cx="5.5" cy="18.5" r="1.2" fill="#A5B4FC" />
      </svg>
    );
  }

  if (name === "RAG") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="#0284C7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" fill="#0284C7" fillOpacity="0.16" />
        <path d="M3 12.2 12 16.7l9-4.5" />
        <path d="M3 16.8 12 21.3l9-4.5" />
      </svg>
    );
  }

  if (name === "AI Agents") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="3.4" fill="#0052FF" />
        <circle cx="12" cy="4.2" r="2" fill="#1D1D1F" />
        <circle cx="18.8" cy="16.2" r="2" fill="#1D1D1F" />
        <circle cx="5.2" cy="16.2" r="2" fill="#1D1D1F" />
        <path
          d="M12 6.2V8.6M17 15.1 14.8 13.7M7 15.1 9.2 13.7"
          stroke="#1D1D1F"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "Gemini API") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="gemini-star" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="0.55" stopColor="#6366F1" />
            <stop offset="1" stopColor="#9333EA" />
          </linearGradient>
        </defs>
        <path
          d="M12 2C12.3 7.4 16.6 11.7 22 12C16.6 12.3 12.3 16.6 12 22C11.7 16.6 7.4 12.3 2 12C7.4 11.7 11.7 7.4 12 2Z"
          fill="url(#gemini-star)"
        />
      </svg>
    );
  }

  if (name === "Bittensor") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <g transform="translate(2.5 2.5) scale(0.92)">
          <path
            fill="#1D1D1F"
            d="M12.53 17.783v-9.08a4.144 4.144 0 0 0-4.14-4.117v14.511a3.8 3.8 0 0 0 3.96 3.841 4.28 4.28 0 0 0 2.816-.816c-2.39-.253-2.635-1.693-2.635-4.339"
          />
          <path
            fill="#1D1D1F"
            d="M3.775.787A3.8 3.8 0 0 0 0 4.587h16.893a3.8 3.8 0 0 0 3.775-3.8z"
          />
        </g>
      </svg>
    );
  }

  if (name === "Ethereum / EVM") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M12 2.2 6.2 12 12 15.4 17.8 12 12 2.2Z" fill="#627EEA" />
        <path d="M12 2.2V15.4L17.8 12 12 2.2Z" fill="#3B53B8" />
        <path d="M6.2 13.4 12 21.8 17.8 13.4 12 16.8 6.2 13.4Z" fill="#627EEA" />
        <path d="M12 16.8V21.8L17.8 13.4 12 16.8Z" fill="#3B53B8" />
      </svg>
    );
  }

  if (name === "Viem") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M4.5 5.5H8.4L12 14.8L15.6 5.5H19.5L13.7 19H10.3L4.5 5.5Z"
          fill="#111113"
        />
      </svg>
    );
  }

  if (name === "Smart Contracts") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="#0F766E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2.5 5 5.5v5.8c0 4.5 3 8.4 7 10.2 4-1.8 7-5.7 7-10.2V5.5l-7-3Z" fill="#0F766E" fillOpacity="0.12" />
        <path d="m9.2 12.1 1.9 1.9 3.8-4.2" />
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
        <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="#0F5C4D" fillOpacity="0.12" />
        <path d="M8.5 10.5V7.2a3.5 3.5 0 1 1 7 0v3.3" />
        <circle cx="12" cy="15.5" r="1.2" fill="#0F5C4D" stroke="none" />
      </svg>
    );
  }

  if (name === "REST APIs") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="#059669"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 6 3.5 12 8 18" />
        <path d="m16 6 4.5 6-4.5 6" />
        <path d="m13.5 5-3 14" />
      </svg>
    );
  }

  if (name === "LangChain") {
    const icon = SIMPLE_ICON_MAP.LangChain;
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#0F766E" aria-hidden="true">
        <path d={icon.path} />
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
