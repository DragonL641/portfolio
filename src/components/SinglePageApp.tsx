// 单页应用控制器 — 管理 Tab 状态，条件渲染对应的内容区块
"use client"; // "use client" 标记这是客户端组件（会在浏览器运行）
// 没有这个指令的组件默认是 Server Component（只在服务端/构建时运行）
// 需要交互（useState、onClick）的组件必须是 Client Component

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import Hero from "@/components/sections/Hero";
import TabNav from "@/components/sections/TabNav";
import AboutSection from "@/components/sections/AboutSection";
import ShowcaseSection from "@/components/sections/ShowcaseSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import FooterSection from "@/components/sections/FooterSection";

// TypeScript 联合类型，限制 activeTab 只能是这五个值
type TabKey = "home" | "education" | "experience" | "projects" | "skills";

export default function SinglePageApp() {
  // useState — 组件内部状态（类似实例变量），改变时组件自动重新渲染
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  // useRef — 获取 DOM 元素的引用（类似 document.getElementById），不会触发重新渲染
  const contentRef = useRef<HTMLDivElement>(null);
  // useTranslations — 从 Context 中获取翻译函数
  const t = useTranslations();

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    // 延迟滚动，等动画开始后再滚动到内容区域
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  // t("tabs.home") 会从翻译 JSON 中读取 tabs.home 对应的字符串
  const tabs: { key: TabKey; label: string }[] = [
    { key: "home", label: t("tabs.home") },
    { key: "education", label: t("tabs.education") },
    { key: "experience", label: t("tabs.experience") },
    { key: "projects", label: t("tabs.projects") },
    { key: "skills", label: t("tabs.skills") },
  ];

  return (
    <>
      {/* 向 TabNav 传递 props（类似方法参数），实现状态提升：状态定义在这里，子组件通过回调修改 */}
      <TabNav tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
      <Hero />
      <div ref={contentRef} className="min-h-[60vh]">
        {/* AnimatePresence 包裹需要退出动画的元素，mode="wait" 表示旧元素退完再进新元素 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab} // key 变化时 React 会卸载旧元素、挂载新元素，触发动画
            initial={{ opacity: 0, y: 12 }}  // 初始状态：透明 + 向下偏移 12px
            animate={{ opacity: 1, y: 0 }}    // 动画到：不透明 + 原位
            exit={{ opacity: 0, y: -12 }}     // 退出时：透明 + 向上偏移 12px
            transition={{ duration: 0.3 }}
          >
            {/* 条件渲染：&& 表示"前面为 true 时才渲染后面的内容" */}
            {activeTab === "home" && (
              <>
                <div className="bg-background-alt">
                  <AboutSection />
                </div>
                <ShowcaseSection />
              </>
            )}
            {activeTab === "experience" && (
              <div className="bg-background-alt">
                <ExperienceSection />
              </div>
            )}
            {activeTab === "skills" && (
              <div className="bg-background-alt">
                <SkillsSection />
              </div>
            )}
            {activeTab === "projects" && (
              <div className="bg-background-alt">
                <ProjectsSection />
              </div>
            )}
            {activeTab === "education" && (
              <div className="bg-background-alt">
                <EducationSection />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="bg-background-alt">
        <FooterSection />
      </div>
    </>
  );
}
