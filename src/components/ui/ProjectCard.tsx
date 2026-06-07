// 项目卡片组件 — 展示项目名称、标签、描述和链接
"use client";

import { motion } from "motion/react";
import { FolderGit2, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
  animationDelay?: number;
  animationDirection?: "left" | "right";
}

export default function ProjectCard({
  title,
  description,
  tags,
  link,
  linkLabel = "View Project",
  animationDelay = 0,
  animationDirection = "left",
}: ProjectCardProps) {
  const offsetX = animationDirection === "left" ? -30 : 30;

  // 动态标签模式：有链接时用 <a>（可点击），否则用 <div>（纯展示）
  const Wrapper = (link && link !== "#") ? "a" : "div";
  const wrapperProps = (link && link !== "#")
    // as const 将字符串字面量类型收窄（"a" 不会变成 string）
    ? { href: link, target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper {...wrapperProps}>
      <motion.div
        className="w-full rounded-xl border border-border shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-deep)]"
        initial={{ opacity: 0, x: offsetX }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: animationDelay }}
      >
        {/* Header bar */}
        <div
          className="flex items-center justify-between rounded-t-xl bg-primary/5 px-4 py-3"
        >
          <div className="flex items-center gap-2">
            <FolderGit2 size={20} className="text-primary" />
            <p className="heading-display font-heading text-[22px] font-bold tracking-[-0.25px]">{title}</p>
          </div>
          <div className="flex flex-wrap justify-end gap-1.5">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold tracking-[0.125px] text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-4">
          <p className="text-base leading-relaxed text-text-light">{description}</p>
          {link && link !== "#" && (
            <span
              className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-3 py-2 text-sm font-heading text-primary transition-colors hover:bg-primary/20"
            >
              <ExternalLink size={14} />
              {linkLabel}
            </span>
          )}
        </div>
      </motion.div>
    </Wrapper>
  );
}
