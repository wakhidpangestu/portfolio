"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface NavItem {
  id: string;
  href: string;
  label: string;
  mobileLabel: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "top", href: "#top", label: "Home", mobileLabel: "Home" },
  { id: "about", href: "#about", label: "About", mobileLabel: "About" },
  { id: "experience", href: "#experience", label: "Work", mobileLabel: "Work" },
  { id: "projects", href: "#projects", label: "Projects", mobileLabel: "Projects" },
  { id: "wins", href: "#wins", label: "Track Record", mobileLabel: "Record" },
];

export function TopNavbar() {
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      if (scrollY < 160) {
        setActiveId("top");
        return;
      }

      const viewportAnchor = scrollY + window.innerHeight * 0.3;
      let current = "top";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.offsetTop <= viewportAnchor) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    e.preventDefault();
    setActiveId(item.id);
    if (item.id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "#top");
      return;
    }
    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", item.href);
    }
  };

  return (
    <header className="sticky top-4 z-50 mx-auto flex w-fit max-w-full items-center gap-0.5 rounded-full bg-white/80 p-1.5 text-[13px] ring-1 ring-black/[0.06] backdrop-blur-xl sm:gap-1 sm:text-sm">
      <nav aria-label="Primary navigation" className="flex items-center gap-0.5 sm:gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              aria-current={isActive ? "page" : undefined}
              className={`relative cursor-pointer whitespace-nowrap rounded-full px-2 py-1.5 font-medium transition-colors min-[360px]:px-2.5 sm:px-3 ${
                isActive
                  ? "text-white"
                  : "text-[#6e6e73] hover:text-[#1d1d1f]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="top-nav-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[#1d1d1f]"
                />
              )}
              <span className="relative sm:hidden">{item.mobileLabel}</span>
              <span className="relative hidden sm:inline">{item.label}</span>
            </a>
          );
        })}
        <span
          aria-hidden="true"
          className="mx-0.5 h-4 w-px bg-black/[0.08]"
        />
        <Link
          href="/cv"
          className="relative cursor-pointer whitespace-nowrap rounded-full px-2 py-1.5 font-medium text-[#6e6e73] transition-colors hover:text-[#1d1d1f] min-[360px]:px-2.5 sm:px-3"
        >
          CV
        </Link>
      </nav>
    </header>
  );
}
