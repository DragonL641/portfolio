"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import Hero from "@/components/sections/Hero";
import TabNav from "@/components/sections/TabNav";
import AboutSection from "@/components/sections/AboutSection";
import ShowcaseSection from "@/components/sections/ShowcaseSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import FooterSection from "@/components/sections/FooterSection";

type TabKey = "home" | "education" | "experience" | "projects" | "skills";

export default function SinglePageApp() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  const contentRef = useRef<HTMLDivElement>(null);
  const t = useTranslations();

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const tabs: { key: TabKey; label: string }[] = [
    { key: "home", label: t("tabs.home") },
    { key: "education", label: t("tabs.education") },
    { key: "experience", label: t("tabs.experience") },
    { key: "projects", label: t("tabs.projects") },
    { key: "skills", label: t("tabs.skills") },
  ];

  return (
    <>
      <TabNav tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
      <Hero />
      <div ref={contentRef} className="min-h-[60vh]">
        {activeTab === "home" && (
          <>
            <AboutSection />
            <ShowcaseSection />
          </>
        )}
        {activeTab === "experience" && <ExperienceSection />}
        {activeTab === "skills" && <SkillsSection />}
        {activeTab === "projects" && <ProjectsSection />}
        {activeTab === "education" && <EducationSection />}
      </div>
      <FooterSection />
    </>
  );
}
