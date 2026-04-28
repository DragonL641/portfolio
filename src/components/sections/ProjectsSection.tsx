"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import ProjectCard from "@/components/ui/ProjectCard";

export default function ProjectsSection() {
  const t = useTranslations("projects");
  const items = t.raw("items") as {
    title: string;
    description: string;
    tags: string[];
    link?: string;
  }[];

  return (
    <div className="mx-auto w-[90%] px-[10px] py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-center font-heading text-[56px] font-normal leading-tight" style={{ marginTop: 80 }}>
          {t("title")}
        </p>
      </motion.div>

      <div className="mt-10 space-y-8">
        {items.map((project, i) => (
          <ProjectCard
            key={i}
            title={project.title}
            description={project.description}
            tags={project.tags}
            link={project.link}
            linkLabel={t("viewProject")}
            animationDelay={i * 0.15}
            animationDirection={i % 2 === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </div>
  );
}
