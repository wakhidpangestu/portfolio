"use client";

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

export function BottomNavbar() {
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      if (scrollY < 160) {
        setActiveId("top");
        return;
      }

      const viewportMid = scrollY + window.innerHeight * 0.35;
      let current = "top";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.offsetTop <= viewportMid) {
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
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-6">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex w-fit max-w-full items-center gap-0.5 rounded-full bg-white/85 p-1.5 text-[13px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.08] backdrop-blur-xl sm:gap-1 sm:text-sm"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              aria-current={isActive ? "page" : undefined}
              className={`relative cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1.5 font-medium transition-colors min-[360px]:px-3 sm:px-3.5 ${
                isActive
                  ? "text-white"
                  : "text-[#6e6e73] hover:text-[#1d1d1f]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="bottom-nav-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[#1d1d1f]"
                />
              )}
              <span className="relative sm:hidden">{item.mobileLabel}</span>
              <span className="relative hidden sm:inline">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
