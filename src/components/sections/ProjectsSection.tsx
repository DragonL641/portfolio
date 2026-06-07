// 项目区块 — 数据驱动渲染：JSON 数组 → 组件列表
// 典型的 Section 组件结构：标题动画 → .map() 渲染列表
"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import ProjectCard from "@/components/ui/ProjectCard";

export default function ProjectsSection() {
  const t = useTranslations("projects");
  // link? 中的 ? 表示可选字段（类似 Java 的 Optional<String>）
  const items = t.raw("items") as {
    title: string;
    description: string;
    tags: string[];
    link?: string;
  }[];

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="heading-display text-center font-heading text-[48px] font-bold leading-tight tracking-[-1.5px] text-text">
          {t("title")}
        </h2>
      </motion.div>

      <div className="mt-12 space-y-8">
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
