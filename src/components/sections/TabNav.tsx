// Tab 导航栏 — 包含桌面端标签页、移动端汉堡菜单、语言切换器
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

type TabKey = "home" | "education" | "experience" | "projects" | "skills";

// interface 定义组件的 Props 类型（类似 Java 的方法签名）
// 父组件 SinglePageApp 通过这些属性传递数据和回调
interface TabNavProps {
  tabs: { key: TabKey; label: string }[]; // 标签列表
  activeTab: TabKey;                       // 当前激活的标签（父组件控制）
  onTabChange: (tab: TabKey) => void;      // 标签切换回调（通知父组件更新状态）
}

export default function TabNav({ tabs, activeTab, onTabChange }: TabNavProps) {
  const t = useTranslations();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    // sticky 导航栏，滚动时固定在顶部
    // role 和 aria-* 是无障碍（a11y）属性，帮助屏幕阅读器理解页面结构
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm" role="navigation">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
        {/* Logo 点击回到首页 */}
        <button
          onClick={() => onTabChange("home")}
          className="font-signature text-2xl font-bold text-primary no-underline"
        >
          {t("hero.name")}
        </button>

        {/* 桌面端：标签页 + 语言切换 */}
        {/* md:flex 表示屏幕宽度 >= 768px 时显示，hidden 表示默认隐藏 */}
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

        {/* 移动端：汉堡菜单按钮（纯 CSS 动画实现 × 变换） */}
        {/* md:hidden 表示屏幕宽度 >= 768px 时隐藏 */}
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
