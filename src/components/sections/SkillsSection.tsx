// 技能区块 — 技术技能（前端/后端/工具）+ 语言能力 + 语言成绩
"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Icon } from "@iconify/react"; // @iconify/react 按需加载品牌/技术图标
import { Monitor, Server, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SkillsSection() {
  const t = useTranslations("skills");
  const techSkills = t.raw("techSkills") as {
    title: string;
    items: { name: string; icon: string }[];
  }[];
  const languages = t.raw("languages") as { name: string; level: string }[];
  const languageScores = t.raw("languageScores") as {
    title: string;
    items: { name: string; score: string }[];
  };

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

      {/* Skill sections - alternating layout */}
      {/* ci % 2 === 1 用 md:order-2 实现图标和文字的交替左右排列 */}
      {techSkills.map((category, ci) => (
        <motion.div
          key={ci}
          className="mt-12 flex flex-col items-center gap-6 md:flex-row"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: ci * 0.1 }}
        >
          <div className={`flex-1 ${ci % 2 === 1 ? "md:order-2" : ""}`}>
            <div className="flex items-center justify-center">
              <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-primary/10">
                {ci === 0 ? <Monitor size={56} className="text-primary" /> :
                 ci === 1 ? <Server size={56} className="text-primary" /> :
                 <Wrench size={56} className="text-primary" />}
              </div>
            </div>
          </div>

          <div className={`ml-0 flex-1 md:ml-[50px] ${ci % 2 === 1 ? "md:order-1 md:ml-0 md:mr-[50px]" : ""}`}>
            <p className="heading-display font-heading text-[26px] font-bold tracking-[-0.625px]">{category.title}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {category.items.map((skill, si) => (
                // hover:border-primary 鼠标悬停时边框变为主题色（Tailwind 的 hover: 前缀）
                <span
                  key={si}
                  className="inline-flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-sm transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon icon={skill.icon} width={16} />
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Languages */}
      <motion.div
        className="mt-14"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <p className="mb-4 font-heading text-[26px] font-bold tracking-[-0.625px] text-text-light">{t("languagesTitle")}</p>
        <div className="flex flex-wrap gap-4">
          {languages.map((lang, i) => (
            <div key={i} className="flex items-center gap-2 rounded border border-border px-4 py-2">
              <span className="font-heading text-sm font-medium">{lang.name}</span>
              <span className="text-xs text-text-light">{lang.level}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Language Scores */}
      <motion.div
        className="mt-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <p className="mb-4 font-heading text-[26px] font-bold tracking-[-0.625px] text-text-light">{languageScores.title}</p>
        <div className="flex flex-wrap gap-3">
          {languageScores.items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-lg border border-border px-5 py-3 shadow-[var(--shadow-card)]"
            >
              <span className="text-sm font-medium">{item.name}</span>
              <Badge>{item.score}</Badge>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
