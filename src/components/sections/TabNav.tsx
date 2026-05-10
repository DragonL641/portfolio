"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

type TabKey = "home" | "education" | "experience" | "projects" | "skills";

interface TabNavProps {
  tabs: { key: TabKey; label: string }[];
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

export default function TabNav({ tabs, activeTab, onTabChange }: TabNavProps) {
  const t = useTranslations();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm" role="navigation">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
        {/* Logo - signature style */}
        <button
          onClick={() => onTabChange("home")}
          className="font-signature text-2xl font-bold text-primary no-underline"
        >
          {t("hero.name")}
        </button>

        {/* Right side: tabs + language switcher */}
        <div className="hidden items-center gap-0 md:flex" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`px-5 py-4 font-heading text-[15px] font-semibold tracking-wide transition-colors duration-200 ${
                activeTab === tab.key
                  ? "text-primary"
                  : "text-text-light hover:bg-background-alt hover:text-text"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <LanguageSwitcher />
        </div>

        {/* Mobile: hamburger */}
        <button
          className="flex cursor-pointer items-center justify-center p-4 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className="relative block h-[2px] w-[18px] transition-all duration-300"
            style={menuOpen ? { background: "transparent" } : { background: "var(--color-text)" }}
          >
            <span
              className="absolute left-0 block h-full w-full transition-all duration-300"
              style={
                menuOpen
                  ? { top: 0, background: "var(--color-text)", transform: "rotate(45deg)" }
                  : { top: "-5px", background: "var(--color-text)" }
              }
            />
            <span
              className="absolute left-0 block h-full w-full transition-all duration-300"
              style={
                menuOpen
                  ? { top: 0, background: "var(--color-text)", transform: "rotate(-45deg)" }
                  : { top: "5px", background: "var(--color-text)" }
              }
            />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="border-t border-border bg-background px-6 py-2 md:hidden"
            role="menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.key}
                role="menuitem"
                onClick={() => {
                  onTabChange(tab.key);
                  setMenuOpen(false);
                }}
                className={`block w-full py-4 text-left font-heading text-[15px] font-semibold ${
                  activeTab === tab.key ? "text-primary" : "text-text-light"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <div className="border-t border-border py-4">
              <LanguageSwitcher />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
