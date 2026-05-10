"use client";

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
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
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
