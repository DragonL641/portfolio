"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

export default function ProjectsSection() {
  const t = useTranslations("projects");
  const items = t.raw("items") as {
    title: string;
    description: string;
    tags: string[];
    image: string;
    link: string;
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

      <div className="mt-10 flex flex-wrap gap-6">
        {items.map((project, i) => (
          <motion.div
            key={i}
            className="cursor-pointer flex-[1_1_25%] p-8"
            style={{ boxShadow: "rgba(0,0,0,0.2) 0px 10px 30px -15px" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            whileHover={{
              boxShadow: "rgba(0,0,0,0.2) 0px 20px 30px -10px",
            }}
          >
            {/* Repo icon + name */}
            <div className="mb-3 flex items-center gap-2">
              <Icon icon="lucide:code-2" width={16} className="text-text-light" />
              <p className="font-heading text-[25px] font-bold leading-tight" style={{ color: "rgb(36,41,46)" }}>
                {project.title}
              </p>
            </div>

            {/* Description */}
            <p className="mt-2 line-clamp-2 text-base leading-relaxed" style={{ color: "rgb(88,96,105)" }}>
              {project.description}
            </p>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {project.tags.map((tag, ti) => (
                <span key={ti} className="flex items-center gap-1 text-[13px]" style={{ color: "rgb(106,115,125)" }}>
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary" />
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
