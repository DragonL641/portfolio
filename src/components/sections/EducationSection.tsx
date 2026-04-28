"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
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

      <div className="mt-10 space-y-8">
        {degrees.map((degree, i) => (
          <CardWithLogo
            key={i}
            logoReactNode={<GraduationCap size={48} className="text-primary" />}
            logoImage={degree.logo}
            title={degree.university}
            subtitle={degree.major}
            period={degree.period}
            descriptions={[degree.courses]}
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
