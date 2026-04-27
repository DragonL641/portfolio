"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

type TabKey = "about" | "experience" | "skills" | "projects" | "education";

interface TabNavProps {
  tabs: { key: TabKey; label: string }[];
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

export default function TabNav({ tabs, activeTab, onTabChange }: TabNavProps) {
  const t = useTranslations();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[90%] items-center justify-between px-[10px] py-5">
        {/* Logo - signature style */}
        <button
          onClick={() => onTabChange("about")}
          className="font-signature text-2xl font-bold text-primary no-underline"
        >
          {t("hero.name")}
        </button>

        {/* Right side: tabs + language switcher */}
        <div className="hidden items-center gap-0 md:flex">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`px-5 py-5 font-heading text-sm font-medium tracking-wide transition-colors duration-200 ${
                activeTab === tab.key
                  ? "text-primary"
                  : "text-text-light hover:text-text"
              }`}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#A6E1FA")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
              }
            >
              {tab.label}
            </button>
          ))}
          <LanguageSwitcher />
        </div>

        {/* Mobile: hamburger */}
        <input
          type="checkbox"
          id="menu-btn"
          className="hidden"
          checked={menuOpen}
          onChange={() => setMenuOpen(!menuOpen)}
        />
        <label
          htmlFor="menu-btn"
          className="flex cursor-pointer items-center justify-center p-7 md:hidden"
        >
          <span className="relative block h-[2px] w-[18px] bg-text transition-all duration-200 before:absolute before:left-0 before:top-[5px] before:block before:h-full before:w-full before:bg-text before:transition-all before:duration-200 after:absolute after:left-0 after:top-[-5px] after:block after:h-full after:w-full after:bg-text after:transition-all after:duration-200"
            style={
              menuOpen
                ? { background: "transparent" }
                : {}
            }
          />
        </label>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-border bg-background px-6 py-2 md:hidden">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                onTabChange(tab.key);
                setMenuOpen(false);
              }}
              className={`block w-full py-5 text-left font-heading text-sm font-medium ${
                activeTab === tab.key ? "text-primary" : "text-text-light"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <div className="border-t border-border py-4">
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </nav>
  );
}
