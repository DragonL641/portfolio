"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Mountain, Camera, Code2, Plane } from "lucide-react";

const sectionIcons = [Mountain, Camera, Code2, Plane];

export default function ShowcaseSection() {
  const t = useTranslations("showcase");
  const items = t.raw("items") as {
    title: string;
    tags: string[];
    description: string;
    image: string;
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

      {items.map((item, i) => {
        const IconComp = sectionIcons[i % sectionIcons.length];
        return (
          <motion.div
            key={i}
            className={`mt-12 flex flex-col items-center gap-8 md:flex-row ${
              i % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            {/* Image side */}
            <div className="flex flex-1 items-center justify-center">
              <div className="flex h-[180px] w-full items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-accent to-background-alt shadow-[var(--shadow-card)] md:h-[200px] md:w-[260px]">
                <IconComp size={56} className="text-primary" strokeWidth={1.5} />
              </div>
            </div>

            {/* Text side */}
            <div className="flex-1">
              <h3 className="heading-display text-[22px] font-bold tracking-[-0.25px] text-text">{item.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-text-light">
                {item.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
