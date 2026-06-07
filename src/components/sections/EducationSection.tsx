// 教育经历区块 — 复用 CardWithLogo 组件展示学位信息
"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { GraduationCap, Award } from "lucide-react";
import CardWithLogo from "@/components/ui/CardWithLogo";

export default function EducationSection() {
  const t = useTranslations("education");
  const degrees = t.raw("degrees") as {
    university: string;
    major: string;
    period: string;
    courses: string;
    honor: string;
    logo: string;
  }[];

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2
          className="heading-display text-center font-heading text-[48px] font-bold leading-tight tracking-[-1.5px] text-text"
        >
          {t("title")}
        </h2>
      </motion.div>

      <div className="mt-12 space-y-8">
        {degrees.map((degree, i) => (
          <CardWithLogo
            key={i}
            logoReactNode={<GraduationCap size={48} className="text-primary" />}
            logoImage={degree.logo}
            title={degree.university}
            subtitle={degree.major}
            period={degree.period}
            descriptions={[degree.courses]}
            // 可选 Props 模式：有值时传入，否则传 undefined（组件内部判断不渲染）
            badgeNode={degree.honor ? <Award size={14} /> : undefined}
            badge={degree.honor ? { icon: "lucide:award", text: degree.honor } : undefined}
            animationDelay={i * 0.15}
            animationDirection={i % 2 === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </div>
  );
}
