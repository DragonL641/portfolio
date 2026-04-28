"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const emojis = ["🏔️", "📸", "💻", "✈️"];

export default function ShowcaseSection() {
  const t = useTranslations("showcase");
  const items = t.raw("items") as {
    title: string;
    tags: string[];
    description: string;
    image: string;
  }[];

  return (
    <div className="mx-auto w-[90%] px-[10px] py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-center font-heading text-[40px] font-normal leading-tight text-text">
          {t("title")}
        </p>
      </motion.div>

      {items.map((item, i) => (
        <motion.div
          key={i}
          className={`mt-10 flex flex-col items-center gap-8 md:flex-row ${
            i % 2 === 1 ? "md:flex-row-reverse" : ""
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.15 }}
        >
          {/* Image side */}
          <div className="flex flex-1 items-center justify-center">
            <div className="flex h-[200px] w-[260px] items-center justify-center rounded-2xl border-2 border-border bg-gradient-to-br from-primary-light to-background-alt">
              <div className="text-center">
                <div className="text-[48px]">{emojis[i % emojis.length]}</div>
                <p className="mt-1 text-xs text-primary">图片占位</p>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-text">{item.title}</h3>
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
      ))}
    </div>
  );
}
