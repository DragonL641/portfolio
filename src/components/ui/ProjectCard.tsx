"use client";

import { motion } from "framer-motion";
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
  linkLabel = "查看项目",
  animationDelay = 0,
  animationDirection = "left",
}: ProjectCardProps) {
  const offsetX = animationDirection === "left" ? -30 : 30;

  const Wrapper = (link && link !== "#") ? "a" : "div";
  const wrapperProps = (link && link !== "#")
    ? { href: link, target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper {...wrapperProps}>
      <motion.div
        className="shadow-[5px_5px_5px_var(--color-card-shadow)] w-full rounded-[7px] border-b border-l border-r border-border"
        initial={{ opacity: 0, x: offsetX }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: animationDelay }}
      >
        {/* Header bar */}
        <div
          className="bg-primary/47 flex items-center justify-between rounded-t-[7px] px-4 py-3"
        >
          <div className="flex items-center gap-2">
            <FolderGit2 size={20} className="text-primary-dark" />
            <p className="font-heading text-[23px] font-medium">{title}</p>
          </div>
          <div className="flex flex-wrap justify-end gap-1.5">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="rounded-full bg-white/60 px-2.5 py-0.5 text-[13px] font-medium text-primary-dark"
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
              className="mt-3 inline-flex items-center gap-1.5 rounded-[7px] bg-primary/50 px-3 py-2 text-sm font-heading text-text transition-colors hover:bg-primary/70"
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
