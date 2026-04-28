"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import CardWithLogo from "@/components/ui/CardWithLogo";

export default function ExperienceSection() {
  const t = useTranslations("experience");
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
    <div className="mx-auto w-[90%] px-[10px] py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p
          className="text-center font-heading text-[56px] font-normal leading-tight"
          style={{ marginTop: 80 }}
        >
          {t("title")}
        </p>
      </motion.div>

      {sections.map((section, si) => (
        <div key={si} className="mt-10">
          <p className="mb-6 text-center text-[30px] font-normal text-text-light">
            {section.title}
          </p>

          <div className="space-y-8">
            {section.items.map((item, i) => (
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
