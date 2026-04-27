"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

export default function SkillsSection() {
  const t = useTranslations("skills");
  const techSkills = t.raw("techSkills") as {
    title: string;
    items: { name: string; icon: string }[];
  }[];
  const languages = t.raw("languages") as { name: string; level: string }[];
  const certifications = t.raw("certifications") as {
    title: string;
    items: { name: string; org: string; year: string; logo: string }[];
  };

  return (
    <div className="mx-auto w-[90%] px-[10px] py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-center font-heading text-[60px] font-normal leading-tight">
          {t("title")}
        </p>
      </motion.div>

      {/* Skill sections - alternating layout */}
      {techSkills.map((category, ci) => (
        <motion.div
          key={ci}
          className="mt-10 flex flex-col items-center gap-4 md:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: ci * 0.15 }}
        >
          {/* Icon/illustration side */}
          <div className={`flex-1 ${ci % 2 === 1 ? "md:order-2" : ""}`}>
            <div className="flex items-center justify-center">
              <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-primary/10">
                <Icon
                  icon={
                    ci === 0 ? "lucide:monitor" :
                    ci === 1 ? "lucide:server" :
                    "lucide:wrench"
                  }
                  width={56}
                  className="text-primary"
                />
              </div>
            </div>
          </div>

          {/* Skills list side */}
          <div className={`ml-0 flex-1 md:ml-[50px] ${ci % 2 === 1 ? "md:order-1 md:ml-0 md:mr-[50px]" : ""}`}>
            <p className="font-heading text-[30px] font-medium">{category.title}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {category.items.map((skill, si) => (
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
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <p className="mb-4 text-lg font-medium text-primary">+ Languages</p>
        <div className="flex flex-wrap gap-4">
          {languages.map((lang, i) => (
            <div key={i} className="flex items-center gap-2 rounded border border-border px-4 py-2">
              <span className="font-heading text-sm font-medium">{lang.name}</span>
              <span className="text-xs text-text-light">{lang.level}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Certifications */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <p className="mb-6 text-lg font-medium text-primary">+ {certifications.title}</p>
        <div className="flex flex-wrap gap-4">
          {certifications.items.map((cert, i) => (
            <div
              key={i}
              className="group relative w-full overflow-hidden rounded-[5px] border border-border text-center md:w-[30%]"
              style={{ boxShadow: "5px 5px 5px #d9dbdf", marginBottom: 30 }}
            >
              {/* Logo area */}
              <div className="flex items-center justify-center py-3">
                <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-primary/10">
                  <Icon icon="lucide:award" width={32} className="text-primary" />
                </div>
              </div>
              {/* Text */}
              <p className="px-2.5 font-heading text-xl font-medium">{cert.name}</p>
              <p className="px-2.5 pb-4 text-lg text-gray">{cert.org}</p>
              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-sm font-medium uppercase tracking-widest text-white">{cert.year}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
