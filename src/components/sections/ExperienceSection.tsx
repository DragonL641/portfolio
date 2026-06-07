// 工作经历区块 — 按实习/全职分组，使用 CardWithLogo 卡片展示
"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Building2 } from "lucide-react";
import CardWithLogo from "@/components/ui/CardWithLogo";

export default function ExperienceSection() {
  const t = useTranslations("experience");
  // 嵌套数据结构：sections → items，类型断言确保数据结构正确
  const sections = t.raw("sections") as {
    title: string;
    items: {
      company: string;
      role: string;
      period: string;
      location: string;
      description: string;
      logo: string;
    }[];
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

      {sections.map((section, si) => (
        <div key={si} className="mt-12">
          <p className="mb-6 text-center text-[26px] font-bold tracking-[-0.625px] text-text-light">
            {section.title}
          </p>

          <div className="space-y-8">
            {section.items.map((item, i) => (
              // CardWithLogo 是可复用的卡片组件，通过 Props 控制内容
              // logoReactNode 直接传 JSX 组件作为 props（ReactNode 类型）
              <CardWithLogo
                key={i}
                logoReactNode={<Building2 size={48} className="text-primary" />}
                logoImage={item.logo}
                title={item.company}
                subtitle={`${item.role} · ${item.location}`}
                period={item.period}
                descriptions={[item.description]}
                animationDelay={i * 0.15}
                animationDirection={i % 2 === 0 ? "left" : "right"}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
