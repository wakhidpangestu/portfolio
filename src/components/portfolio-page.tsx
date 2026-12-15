"use client";

import { TopNavbar } from "@/components/top-navbar";
import { TechIcon } from "@/components/tech-icon";
import {
  PROFILE,
  type ProjectItem,
  type RichTextSegment,
  type StatIconName,
} from "@/data/profile";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

function RichSegments({ segments }: { segments: RichTextSegment[] }) {
  return (
    <>
      {segments.map((seg, idx) => {
        const inner = (
          <span className={seg.icon ? "whitespace-nowrap" : undefined}>
            {seg.icon && (
              <img
                src={seg.icon}
                alt={seg.iconAlt ?? ""}
                width={18}
                height={18}
                className="ml-0.5 mr-1 inline-block size-[1.1em] -translate-y-px rounded-[4px] object-cover align-middle"
              />
            )}
            {seg.text}
          </span>
        );

        if (seg.href) {
          return (
            <a
              key={idx}
              href={seg.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#1d1d1f] hover:underline underline-offset-2"
            >
              {inner}
            </a>
          );
        }

        if (seg.bold) {
          return (
            <strong key={idx} className="font-semibold text-[#1d1d1f]">
              {inner}
            </strong>
          );
        }

        return <span key={idx}>{inner}</span>;
      })}
    </>
  );
}

function SectionBadge({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#6e6e73]">
      {icon}
      {label}
    </span>
  );
}

function DiagonalArrow({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`${className} shrink-0 text-[#86868b] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1d1d1f]`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      viewBox="0 0 16 16"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

function GithubGlyph({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInGlyph({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm1.8 13.1H3.6V9h3.5v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" />
    </svg>
  );
}

function MailGlyph({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <rect x="2" y="4" width="20" height="16" rx="2.5" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function InstagramGlyph({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function DocumentGlyph({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M14 2.5H7a2.5 2.5 0 0 0-2.5 2.5v14A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V8L14 2.5Z" />
      <path d="M14 2.5V8h5.5" />
      <path d="M8.5 13h7M8.5 16.5h4.5" />
    </svg>
  );
}

function ChevronDownGlyph({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 16 16"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

function StatIcon({
  name,
  className = "size-5",
}: {
  name: StatIconName;
  className?: string;
}) {
  if (name === "trophy") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <path
          d="M7 4h10v5a5 5 0 0 1-10 0V4Z"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path
          d="M7 4h10v5a5 5 0 0 1-10 0V4Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 6H4.5a1.5 1.5 0 0 0-1.5 1.5v1A3.5 3.5 0 0 0 6.5 12H7m10-6h2.5A1.5 1.5 0 0 1 21 7.5v1a3.5 3.5 0 0 1-3.5 3.5H17M12 14v4m-3.5 2h7"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "graduation") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <path
          d="M12 4 2.5 9 12 14l9.5-5L12 4Z"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path
          d="M12 4 2.5 9 12 14l9.5-5L12 4Zm-6 7.1V16c0 1.9 2.7 3.5 6 3.5s6-1.6 6-3.5v-4.9M21.5 9v5.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "medal") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <circle
          cx="12"
          cy="14.5"
          r="5.5"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path
          d="M8.5 3h7l-1.5 5.5h-4L8.5 3Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="12"
          cy="14.5"
          r="5.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="m12 12.2.7 1.4 1.5.2-1.1 1.1.3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1.1 1.5-.2.7-1.4Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="4"
        rx="1.5"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="15"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M8 3.5v3m8-3v3M3.5 10h17"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isPaperMenuOpen, setIsPaperMenuOpen] = useState(false);
  const paperSelectorRef = useRef<HTMLDivElement | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<"competitions" | "certifications">(
    "competitions"
  );

  const openProjectModal = (project: ProjectItem) => {
    setIsPaperMenuOpen(false);
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setIsPaperMenuOpen(false);
    setSelectedProject(null);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPaperMenuOpen(false);
        setSelectedProject(null);
        setLightboxImage(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!isPaperMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        paperSelectorRef.current &&
        !paperSelectorRef.current.contains(e.target as Node)
      ) {
        setIsPaperMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isPaperMenuOpen]);

  const visibleProjects = PROFILE.projects;

  return (
    <div className="min-h-screen bg-[#f5f5f7] px-4 pt-4 text-[#1d1d1f]">
      {/* FLOATING TOP PILL NAVBAR */}
      <TopNavbar />

      <main className="mx-auto flex max-w-[760px] flex-col gap-4">
        {/* HERO SECTION */}
        <section
          id="top"
          className="flex flex-col items-center pt-16 text-center sm:pt-24"
        >
          <div className="relative">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              width={88}
              height={88}
              className="size-[88px] rounded-full object-cover ring-4 ring-white"
            />
            <span className="absolute -right-3 -bottom-1 flex items-center gap-1 rounded-full bg-white py-0.5 pl-0.5 pr-2 text-[9px] font-medium text-[#1d1d1f] shadow-sm ring-1 ring-black/[0.06]">
              <img
                src={PROFILE.avatarBadge.icon}
                alt={PROFILE.avatarBadge.label}
                width={14}
                height={14}
                className="size-3.5 shrink-0 rounded-full bg-white object-cover ring-1 ring-black/[0.06]"
              />
              {PROFILE.avatarBadge.label}
            </span>
          </div>

          <p className="mt-5 text-sm text-[#6e6e73]">{PROFILE.name}</p>

          <h1 className="mt-2 max-w-xl text-[34px] font-semibold leading-[1.08] tracking-tight min-[380px]:text-[40px] sm:text-[56px]">
            {PROFILE.hero.headlinePrefix}
            <span className="mx-2 inline-flex translate-y-[-3px] align-middle">
              <img
                src={PROFILE.hero.headlineIcon}
                alt={PROFILE.hero.headlineIconAlt}
                width={44}
                height={44}
                className="size-9 shrink-0 rounded-[12px] object-cover shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.08] sm:size-11"
              />
            </span>
            {PROFILE.hero.headlineMiddle}{" "}
            <span className="whitespace-nowrap text-[#86868b]">
              {PROFILE.hero.headlineMuted}
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-[#6e6e73]">
            <RichSegments segments={PROFILE.hero.bioSegments} />
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1d1d1f] px-5 text-sm font-medium text-white transition hover:bg-black"
            >
              Grab my CV ↓
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-[#1d1d1f] ring-1 ring-black/10 transition hover:ring-black/25"
            >
              Let&apos;s talk
            </a>
          </div>

          {/* MARQUEE STRIP */}
          <div className="group relative mt-10 w-full max-w-xl overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 gap-3 pr-3"
                >
                  {PROFILE.marqueeLogos.map((logo) => (
                    <div
                      key={`${dup}-${logo.name}`}
                      title={logo.name}
                      className="transition hover:-translate-y-1"
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        width={44}
                        height={44}
                        className={`size-11 shrink-0 rounded-[12px] shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.08] ${
                          logo.fit === "contain"
                            ? "bg-white object-contain p-1.5"
                            : "object-cover"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* SOCIAL BUTTONS */}
          <div className="mt-6 flex gap-2">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid size-10 place-items-center rounded-xl text-[#86868b] ring-1 ring-black/[0.08] transition hover:text-[#1d1d1f] hover:ring-black/20"
            >
              <GithubGlyph />
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid size-10 place-items-center rounded-xl text-[#86868b] ring-1 ring-black/[0.08] transition hover:text-[#1d1d1f] hover:ring-black/20"
            >
              <LinkedInGlyph />
            </a>
            <a
              href={PROFILE.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid size-10 place-items-center rounded-xl text-[#86868b] ring-1 ring-black/[0.08] transition hover:text-[#1d1d1f] hover:ring-black/20"
            >
              <InstagramGlyph />
            </a>
          </div>
        </section>

        {/* WHERE I'VE WORKED & BUILT */}
        <section className="py-4">
          <p className="text-center text-xs font-medium uppercase tracking-[0.14em] text-[#86868b]">
            Where I&apos;ve worked &amp; built
          </p>
          <div className="mx-auto mt-5 flex max-w-[680px] flex-wrap justify-center gap-x-7 gap-y-4">
            {PROFILE.workedIn.map((org) => (
              <div
                key={org.name}
                className="flex items-center gap-2 text-[#424245] transition hover:text-[#1d1d1f]"
              >
                <img
                  src={org.logo}
                  alt={org.name}
                  width={24}
                  height={24}
                  className={`size-6 shrink-0 rounded-[7px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] ring-1 ring-black/[0.08] ${
                    org.fit === "contain"
                      ? "bg-white object-contain p-0.5"
                      : "object-cover"
                  }`}
                />
                <span className="text-sm font-medium">{org.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT ME */}
        <section
          id="about"
          className="scroll-mt-24 rounded-[28px] bg-white px-5 py-7 ring-1 ring-black/[0.04] sm:rounded-[32px] sm:p-10"
        >
          <div className="mb-8 text-center">
            <SectionBadge
              label="About me"
              icon={
                <svg
                  fill="currentColor"
                  height="14"
                  viewBox="0 0 256 256"
                  width="14"
                  aria-hidden="true"
                >
                  <path
                    d="M192,96a64,64,0,1,1-64-64A64,64,0,0,1,192,96Z"
                    opacity="0.2"
                  />
                  <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" />
                </svg>
              }
            />
            <h2 className="mt-3 text-[28px] font-semibold tracking-tight sm:text-[32px]">
              {PROFILE.about.heading}
            </h2>
          </div>

          <div className="space-y-7">
            {PROFILE.about.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="grid grid-cols-[40px_minmax(0,1fr)] items-center gap-x-3 sm:items-start sm:gap-x-4"
              >
                <img
                  src={pillar.icon}
                  alt={pillar.title}
                  width={40}
                  height={40}
                  className={`size-10 shrink-0 rounded-xl ring-1 ring-black/[0.06] ${
                    pillar.iconFit === "contain"
                      ? "bg-white object-contain p-1.5"
                      : "object-cover"
                  }`}
                />
                <h3 className="font-semibold tracking-tight sm:pt-0.5">
                  {pillar.title}
                </h3>
                <p className="col-span-2 mt-2.5 text-[15px] leading-relaxed text-[#424245] sm:col-span-1 sm:col-start-2 sm:-mt-3 sm:text-[16px]">
                  <RichSegments segments={pillar.segments} />
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-3 gap-2">
            {PROFILE.about.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center rounded-2xl bg-[#f5f5f7] p-4 text-center"
              >
                <span
                  aria-hidden="true"
                  className="mb-2 grid size-11 place-items-center rounded-full bg-white text-[#1d1d1f] shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.06]"
                >
                  <StatIcon name={stat.icon} className="size-5" />
                </span>
                <p className="text-2xl font-semibold tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#6e6e73]">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="scroll-mt-24 rounded-[28px] bg-white px-5 py-7 ring-1 ring-black/[0.04] sm:rounded-[32px] sm:p-10"
        >
          <div className="mb-8 text-center">
            <SectionBadge
              label="Experience"
              icon={
                <svg
                  fill="currentColor"
                  height="14"
                  viewBox="0 0 256 256"
                  width="14"
                  aria-hidden="true"
                >
                  <path
                    d="M224,118.31V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V118.31h0A191.14,191.14,0,0,0,128,144,191.08,191.08,0,0,0,224,118.31Z"
                    opacity="0.2"
                  />
                  <path d="M104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112ZM232,72V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8ZM40,72v41.62A184.07,184.07,0,0,0,128,136a184,184,0,0,0,88-22.39V72ZM216,200V131.63A200.25,200.25,0,0,1,128,152a200.19,200.19,0,0,1-88-20.36V200H216Z" />
                </svg>
              }
            />
            <h2 className="mt-3 text-[28px] font-semibold tracking-tight sm:text-[32px]">
              My Experiences
            </h2>
          </div>

          <ul className="divide-y divide-black/[0.06]">
            {PROFILE.experiences.map((exp) => (
              <li
                key={`${exp.company}-${exp.role}`}
                className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 py-5 first:pt-0 last:pb-0"
              >
                <img
                  src={exp.logo}
                  alt={exp.company}
                  width={40}
                  height={40}
                  className={`size-10 shrink-0 rounded-xl ring-1 ring-black/[0.06] ${
                    exp.logoFit === "contain"
                      ? "bg-white object-contain p-1.5"
                      : "object-cover"
                  }`}
                />
                <div className="contents sm:block">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div className="min-w-0">
                      <p className="font-semibold tracking-tight sm:text-[17px]">
                        {exp.role}
                      </p>
                      <p className="text-sm text-[#6e6e73] sm:text-[15px]">
                        {exp.company}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm tabular-nums text-[#86868b] sm:pt-0.5 sm:text-[15px]">
                      {exp.period}
                    </p>
                  </div>

                  <ul className="col-span-2 mt-3 list-disc space-y-1.5 pl-4 text-[14px] leading-relaxed text-[#424245] marker:text-[#c7c7cc] sm:space-y-2 sm:text-[16px]">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        <RichSegments segments={bullet} />
                      </li>
                    ))}
                  </ul>

                  {exp.images && exp.images.length > 0 && (
                    <div className="col-span-2 mt-3 flex flex-wrap gap-2">
                      {exp.images.map((img) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setLightboxImage(img)}
                          aria-label={`View photo: ${img.alt}`}
                          className="group relative block cursor-zoom-in overflow-hidden rounded-2xl bg-[#f5f5f7] ring-1 ring-black/[0.06]"
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            className="h-28 w-auto object-cover transition duration-300 group-hover:scale-105 sm:h-36"
                          />
                          <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
                        </button>
                      ))}
                    </div>
                  )}

                  {exp.tech.length > 0 && (
                    <div className="col-span-2 mt-3 flex flex-wrap gap-1.5">
                      {exp.tech.map((techName) => (
                        <span
                          key={techName}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-2.5 py-1 text-xs text-[#6e6e73]"
                        >
                          <TechIcon name={techName} className="size-3.5 shrink-0" />
                          {techName}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="scroll-mt-24 rounded-[28px] bg-white px-5 py-7 ring-1 ring-black/[0.04] sm:rounded-[32px] sm:p-10"
        >
          <div className="mb-8 text-center">
            <SectionBadge
              label="Projects"
              icon={
                <svg
                  fill="currentColor"
                  height="14"
                  viewBox="0 0 256 256"
                  width="14"
                  aria-hidden="true"
                >
                  <path
                    d="M208,88v24H69.77a8,8,0,0,0-7.59,5.47L32,208V64a8,8,0,0,1,8-8H93.33a8,8,0,0,1,4.8,1.6L128,80h72A8,8,0,0,1,208,88Z"
                    opacity="0.2"
                  />
                  <path d="M245,110.64A16,16,0,0,0,232,104H216V88a16,16,0,0,0-16-16H130.67L102.94,51.2a16.14,16.14,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V208a8,8,0,0,0,8,8H211.1a8,8,0,0,0,7.59-5.47l28.49-85.47A16.05,16.05,0,0,0,245,110.64ZM93.34,64,123.2,86.4A8,8,0,0,0,128,88h72v16H69.77a16,16,0,0,0-15.18,10.94L40,158.7V64Zm112,136H43.1l26.67-80H232Z" />
                </svg>
              }
            />
            <h2 className="mt-3 text-[28px] font-semibold tracking-tight sm:text-[32px]">
              My Projects
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-2 min-[440px]:grid-cols-2">
            {visibleProjects.map((project) => (
              <li key={project.id}>
                <button
                  type="button"
                  onClick={() => openProjectModal(project)}
                  title={project.description}
                  className="flex h-full w-full cursor-pointer items-center gap-3 rounded-2xl bg-[#f5f5f7] p-3 text-left transition hover:bg-[#ebebef]"
                >
                  <img
                    src={project.icon}
                    alt={project.name}
                    width={40}
                    height={40}
                    className={`size-10 shrink-0 rounded-[12px] shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.08] ${
                      project.iconFit === "contain"
                        ? "bg-white object-contain p-1"
                        : "object-cover"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#1d1d1f]">
                      {project.name}
                    </p>
                    <p className="truncate text-xs text-[#6e6e73]">
                      {project.tagline}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 text-center">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#0071e3] hover:underline"
            >
              Rest of the receipts on GitHub →
            </a>
          </div>
        </section>

        {/* TRACK RECORD */}
        <section
          id="wins"
          className="scroll-mt-24 rounded-[28px] bg-white px-5 py-7 ring-1 ring-black/[0.04] sm:rounded-[32px] sm:p-10"
        >
          <div className="mb-8 text-center">
            <SectionBadge
              label="Track record"
              icon={
                <svg
                  fill="currentColor"
                  height="14"
                  viewBox="0 0 256 256"
                  width="14"
                  aria-hidden="true"
                >
                  <path
                    d="M200,48v63.1c0,39.7-31.75,72.6-71.45,72.9A72,72,0,0,1,56,112V48Z"
                    opacity="0.2"
                  />
                  <path d="M232,64H208V48a8,8,0,0,0-8-8H56a8,8,0,0,0-8,8V64H24A16,16,0,0,0,8,80V96a40,40,0,0,0,40,40h3.65A80.13,80.13,0,0,0,120,191.61V216H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V191.58c31.94-3.23,58.44-25.64,68.08-55.58H208a40,40,0,0,0,40-40V80A16,16,0,0,0,232,64ZM48,120A24,24,0,0,1,24,96V80H48v32q0,4,.39,8Zm144-8.9c0,35.52-29,64.64-64,64.9a64,64,0,0,1-64-64V56H192ZM232,96a24,24,0,0,1-24,24h-.5a81.81,81.81,0,0,0,.5-8.9V80h24Z" />
                </svg>
              }
            />
            <h2 className="mt-3 text-[28px] font-semibold tracking-tight sm:text-[32px]">
              {activeTab === "competitions"
                ? "Hackathons & Competitions"
                : "Verified Certifications"}
            </h2>
          </div>

          <div className="mx-auto -mt-2 mb-6 flex flex-wrap items-center justify-center gap-2">
            {PROFILE.trackRecordStats.map((stat) => (
              <div
                key={stat.label}
                className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] py-1.5 pl-1.5 pr-3.5 ring-1 ring-black/[0.04]"
              >
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-[#1d1d1f] shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.06]"
                >
                  <StatIcon name={stat.icon} className="size-3.5" />
                </span>
                <p className="text-xs leading-none text-[#6e6e73] sm:text-[13px]">
                  <span className="font-semibold tabular-nums text-[#1d1d1f]">
                    {stat.value}
                  </span>{" "}
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mx-auto mb-8 flex w-fit rounded-full bg-[#f5f5f7] p-1"
            role="tablist"
            aria-label="Track record categories"
          >
            <button
              id="tab-competitions"
              type="button"
              role="tab"
              aria-selected={activeTab === "competitions"}
              aria-controls="panel-competitions"
              onClick={() => setActiveTab("competitions")}
              className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "competitions"
                  ? "text-[#1d1d1f]"
                  : "text-[#6e6e73] hover:text-[#1d1d1f]"
              }`}
            >
              {activeTab === "competitions" && (
                <motion.span
                  layoutId="track-record-tab"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-black/[0.04]"
                />
              )}
              <span className="relative">Competitions</span>
            </button>
            <button
              id="tab-certifications"
              type="button"
              role="tab"
              aria-selected={activeTab === "certifications"}
              aria-controls="panel-certifications"
              onClick={() => setActiveTab("certifications")}
              className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "certifications"
                  ? "text-[#1d1d1f]"
                  : "text-[#6e6e73] hover:text-[#1d1d1f]"
              }`}
            >
              {activeTab === "certifications" && (
                <motion.span
                  layoutId="track-record-tab"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-black/[0.04]"
                />
              )}
              <span className="relative">Certifications</span>
            </button>
          </div>

          {activeTab === "competitions" ? (
            <div
              id="panel-competitions"
              role="tabpanel"
              aria-labelledby="tab-competitions"
            >
              <ul className="-mx-3 grid grid-cols-1 gap-1 sm:grid-cols-2">
                {PROFILE.competitions.map((item) => {
                  const content = (
                    <>
                      <img
                        src={item.logo}
                        alt={item.title}
                        width={40}
                        height={40}
                        className={`size-10 shrink-0 rounded-xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] ring-1 ring-black/[0.08] ${
                          item.logoFit === "contain"
                            ? "object-contain p-1.5"
                            : "object-cover"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-medium leading-tight text-[#1d1d1f]">
                          {item.title}
                        </p>
                        <p className="text-sm text-[#6e6e73]">
                          {item.placement}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#0071e3]">
                          {item.project}
                        </p>
                      </div>
                      {item.href && <DiagonalArrow />}
                    </>
                  );

                  return (
                    <li key={item.title}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-[#f5f5f7]"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex w-full items-center gap-3 rounded-2xl p-3 text-left">
                          {content}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div
              id="panel-certifications"
              role="tabpanel"
              aria-labelledby="tab-certifications"
            >
              <ul className="-mx-3 grid grid-cols-1 gap-1 sm:grid-cols-2">
                {PROFILE.certifications.map((cert) => {
                  const content = (
                    <>
                      <img
                        src={cert.logo}
                        alt={cert.issuer}
                        width={40}
                        height={40}
                        className={`size-10 shrink-0 rounded-xl bg-white ring-1 ring-black/[0.06] ${
                          cert.logoFit === "contain"
                            ? "object-contain p-1.5"
                            : "object-cover"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-medium leading-tight text-[#1d1d1f]">
                          {cert.title}
                        </p>
                        <p className="text-sm text-[#6e6e73]">
                          {cert.issuer} · {cert.date}
                        </p>
                        {cert.verifyUrl ? (
                          <p className="mt-0.5 text-xs font-medium text-[#0071e3]">
                            Verify credential
                          </p>
                        ) : (
                          <p className="mt-0.5 text-xs text-[#86868b]">
                            Issued credential
                          </p>
                        )}
                      </div>
                      {cert.verifyUrl && <DiagonalArrow />}
                    </>
                  );

                  return (
                    <li key={`${cert.title}-${cert.issuer}`}>
                      {cert.verifyUrl ? (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-[#f5f5f7]"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex w-full items-center gap-3 rounded-2xl p-3 text-left">
                          {content}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          className="scroll-mt-24 rounded-[28px] bg-white px-5 py-7 ring-1 ring-black/[0.04] sm:rounded-[32px] sm:p-10"
        >
          <div className="mb-8 text-center">
            <SectionBadge
              label="Skills"
              icon={
                <svg
                  fill="currentColor"
                  height="14"
                  viewBox="0 0 256 256"
                  width="14"
                  aria-hidden="true"
                >
                  <path
                    d="M224,96a64,64,0,0,1-94.94,56L73,217A24,24,0,0,1,39,183L104,126.94a64,64,0,0,1,80-90.29L144,80l5.66,26.34L176,112l43.35-40A63.8,63.8,0,0,1,224,96Z"
                    opacity="0.2"
                  />
                  <path d="M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" />
                </svg>
              }
            />
            <h2 className="mt-3 text-[28px] font-semibold tracking-tight sm:text-[32px]">
              Tools I work with
            </h2>
          </div>

          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {PROFILE.skills.map((group) => (
              <div key={group.category}>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#86868b]">
                  {group.category}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] py-1.5 pl-2 pr-3 text-sm font-medium text-[#1d1d1f] ring-1 ring-black/[0.03] transition hover:bg-[#ebebef]"
                    >
                      <TechIcon name={skill} className="size-4 shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section
          id="education"
          className="scroll-mt-24 rounded-[28px] bg-white px-5 py-7 ring-1 ring-black/[0.04] sm:rounded-[32px] sm:p-10"
        >
          <div className="mb-8 text-center">
            <SectionBadge
              label="Education"
              icon={
                <svg
                  fill="currentColor"
                  height="14"
                  viewBox="0 0 256 256"
                  width="14"
                  aria-hidden="true"
                >
                  <path
                    d="M216,113.07v53.22a8,8,0,0,1-2,5.31c-11.3,12.59-38.9,36.4-86,36.4s-74.68-23.81-86-36.4a8,8,0,0,1-2-5.31V113.07L128,160Z"
                    opacity="0.2"
                  />
                  <path d="M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z" />
                </svg>
              }
            />
            <h2 className="mt-3 text-[28px] font-semibold tracking-tight sm:text-[32px]">
              Where I studied
            </h2>
          </div>

          <div className="divide-y divide-black/[0.06]">
            {PROFILE.education.map((edu) => (
              <div
                key={edu.school}
                className="grid grid-cols-[48px_minmax(0,1fr)] gap-x-4 py-6 first:pt-0 last:pb-0"
              >
                <img
                  src={edu.logo}
                  alt={edu.school}
                  width={48}
                  height={48}
                  className="size-12 shrink-0 rounded-xl bg-white p-1 object-contain ring-1 ring-black/[0.06]"
                />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <a
                      href={edu.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold tracking-tight hover:underline sm:text-[17px]"
                    >
                      {edu.school}
                    </a>
                    <p className="text-sm text-[#6e6e73] sm:text-[15px]">
                      {edu.degree}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm tabular-nums text-[#86868b] sm:pt-0.5 sm:text-[15px]">
                    {edu.period}
                  </p>
                </div>

                <div className="col-span-2 mt-4 sm:col-span-1 sm:col-start-2">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#1d1d1f] px-3 py-1 text-xs font-medium text-white">
                      {edu.primaryBadge}
                    </span>
                    <span className="rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#6e6e73]">
                      {edu.secondaryBadge}
                    </span>
                  </div>

                  <p className="mt-4 text-[15px] leading-relaxed text-[#424245] sm:text-[16px]">
                    <RichSegments segments={edu.summary} />
                  </p>

                  <p className="mt-5 text-xs font-medium uppercase tracking-[0.12em] text-[#86868b]">
                    {edu.highlightsLabel}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {edu.highlights.map((hl) => (
                      <span
                        key={hl.label}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white py-1 pl-2 pr-2.5 text-[13px] ring-1 ring-black/[0.08]"
                      >
                        {hl.icon && (
                          <img
                            src={hl.icon}
                            alt=""
                            width={16}
                            height={16}
                            className="size-4 rounded-[4px] bg-white object-cover ring-1 ring-black/[0.06]"
                          />
                        )}
                        <span className="font-medium text-[#1d1d1f]">
                          {hl.label}
                        </span>
                        {hl.detail && (
                          <span className="text-[#86868b]">{hl.detail}</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* OPEN TO FREELANCE CTA */}
        <section
          id="contact"
          className="scroll-mt-24 rounded-[28px] bg-white px-5 py-7 text-center ring-1 ring-black/[0.04] sm:rounded-[32px] sm:p-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-3 py-1 text-xs font-medium text-white">
            <svg
              fill="currentColor"
              height="14"
              viewBox="0 0 256 256"
              width="14"
              aria-hidden="true"
            >
              <path
                d="M224,118.31V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V118.31h0A191.14,191.14,0,0,0,128,144,191.08,191.08,0,0,0,224,118.31Z"
                opacity="0.2"
              />
              <path d="M104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112ZM232,72V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8ZM40,72v41.62A184.07,184.07,0,0,0,128,136a184,184,0,0,0,88-22.39V72ZM216,200V131.63A200.25,200.25,0,0,1,128,152a200.19,200.19,0,0,1-88-20.36V200H216Z" />
            </svg>
            {PROFILE.cta.badge}
          </span>

          <h2 className="mx-auto mt-4 max-w-md text-[28px] font-semibold leading-tight tracking-tight sm:text-[32px]">
            {PROFILE.cta.titlePrefix}{" "}
            <span className="text-[#86868b]">{PROFILE.cta.titleMuted}</span>
          </h2>

          <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-[#6e6e73]">
            {PROFILE.cta.description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1d1d1f] px-5 text-sm font-medium text-white transition hover:bg-black"
            >
              <LinkedInGlyph className="size-4" />
              Connect on LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-[#1d1d1f] ring-1 ring-black/10 transition hover:ring-black/25"
            >
              <MailGlyph className="size-4" />
              Email me
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col items-center justify-between gap-2 py-8 text-sm text-[#86868b] sm:flex-row">
          <p>© 2026 {PROFILE.footer.copyright}</p>
          <p className="inline-flex items-center gap-1.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 18 12"
              className="h-3 w-4 shrink-0 rounded-[2px] ring-1 ring-black/10"
            >
              <rect width="18" height="6" fill="#CE1126" />
              <rect y="6" width="18" height="6" fill="#FFFFFF" />
            </svg>
            {PROFILE.footer.locationText}
          </p>
        </footer>
      </main>

      {/* PROJECT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeProjectModal}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[calc(100vh-2rem)] w-full max-w-md overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl ring-1 ring-black/[0.06]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedProject.icon}
                    alt={selectedProject.name}
                    width={44}
                    height={44}
                    className={`size-11 shrink-0 rounded-[12px] shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.08] ${
                      selectedProject.iconFit === "contain"
                        ? "bg-white object-contain p-1.5"
                        : "object-cover"
                    }`}
                  />
                  <div>
                    <h3
                      id="project-modal-title"
                      className="text-lg font-semibold tracking-tight text-[#1d1d1f]"
                    >
                      {selectedProject.name}
                    </h3>
                    {selectedProject.badge && (
                      <p className="text-xs font-medium text-[#0071e3]">
                        {selectedProject.badge}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeProjectModal}
                  aria-label="Close modal"
                  className="grid size-8 cursor-pointer place-items-center rounded-full bg-[#f5f5f7] text-[#6e6e73] transition hover:bg-[#ebebef] hover:text-[#1d1d1f]"
                >
                  <svg
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-[#424245]">
                {selectedProject.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#f5f5f7] px-2.5 py-1 text-xs font-medium text-[#6e6e73]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {(selectedProject.website ||
                selectedProject.github ||
                (selectedProject.papers && selectedProject.papers.length > 0)) && (
                <div ref={paperSelectorRef} className="mt-6">
                  <div className="flex flex-wrap gap-2.5">
                    {selectedProject.website && (
                      <a
                        href={selectedProject.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1d1d1f] px-4 text-sm font-medium text-white transition hover:bg-black"
                      >
                        Visit live site ↗
                      </a>
                    )}
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          selectedProject.website
                            ? "inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-[#1d1d1f] ring-1 ring-black/10 transition hover:ring-black/25"
                            : "inline-flex h-10 items-center gap-2 rounded-full bg-[#1d1d1f] px-4 text-sm font-medium text-white transition hover:bg-black"
                        }
                      >
                        <GithubGlyph className="size-4" />
                        GitHub
                      </a>
                    )}
                    {selectedProject.papers && selectedProject.papers.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setIsPaperMenuOpen((prev) => !prev)}
                        aria-expanded={isPaperMenuOpen}
                        aria-haspopup="menu"
                        className={
                          selectedProject.website || selectedProject.github
                            ? "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-[#1d1d1f] ring-1 ring-black/10 transition hover:ring-black/25"
                            : "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#1d1d1f] px-4 text-sm font-medium text-white transition hover:bg-black"
                        }
                      >
                        <DocumentGlyph className="size-4" />
                        Research Paper
                        <ChevronDownGlyph
                          className={`size-3.5 transition-transform duration-200 ${
                            isPaperMenuOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  <AnimatePresence initial={false}>
                    {isPaperMenuOpen &&
                      selectedProject.papers &&
                      selectedProject.papers.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.18,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div
                            role="menu"
                            aria-label={`${selectedProject.name} research paper versions`}
                            className="mt-3 flex flex-col gap-1.5 rounded-2xl bg-[#f5f5f7] p-1.5 ring-1 ring-black/[0.05]"
                          >
                            <p className="px-2.5 pt-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#86868b]">
                              Select language
                            </p>
                            {selectedProject.papers.map((paper) => (
                              <a
                                key={paper.href}
                                href={paper.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                role="menuitem"
                                className="group flex items-center justify-between gap-3 rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#1d1d1f] shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.05] transition hover:bg-[#fafafa] active:scale-[0.99]"
                              >
                                <span className="flex min-w-0 items-center gap-2.5">
                                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#f5f5f7] text-[#1d1d1f]">
                                    <DocumentGlyph className="size-3.5" />
                                  </span>
                                  <span className="truncate">{paper.label}</span>
                                </span>
                                <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#6e6e73]">
                                  <span>PDF</span>
                                  <DiagonalArrow className="size-3.5" />
                                </span>
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXPERIENCE PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.alt}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close photo preview"
              className="fixed top-4 right-4 grid size-10 cursor-pointer place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 backdrop-blur-md transition hover:bg-white/25 sm:top-6 sm:right-6"
            >
              <svg
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] max-w-[92vw] flex-col items-center gap-3"
            >
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="max-h-[80vh] max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-white/15"
              />
              <p className="max-w-xl rounded-full bg-black/50 px-4 py-1.5 text-center text-xs text-white/90 ring-1 ring-white/10 backdrop-blur-md sm:text-sm">
                {lightboxImage.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
