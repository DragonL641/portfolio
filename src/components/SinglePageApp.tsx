"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import Hero from "@/components/sections/Hero";
import TabNav from "@/components/sections/TabNav";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import FooterSection from "@/components/sections/FooterSection";

type TabKey = "about" | "experience" | "skills" | "projects" | "education";

export default function SinglePageApp() {
  const [activeTab, setActiveTab] = useState<TabKey>("about");
  const contentRef = useRef<HTMLDivElement>(null);
  const t = useTranslations();

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const tabs: { key: TabKey; label: string }[] = [
    { key: "about", label: t("tabs.about") },
    { key: "experience", label: t("tabs.experience") },
    { key: "skills", label: t("tabs.skills") },
    { key: "projects", label: t("tabs.projects") },
    { key: "education", label: t("tabs.education") },
  ];

  return (
    <>
      <TabNav tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
      <Hero />
      <div ref={contentRef} className="min-h-[60vh]">
        {activeTab === "about" && <AboutSection />}
        {activeTab === "experience" && <ExperienceSection />}
        {activeTab === "skills" && <SkillsSection />}
        {activeTab === "projects" && <ProjectsSection />}
        {activeTab === "education" && <EducationSection />}
      </div>
      <FooterSection />
    </>
  );
}
