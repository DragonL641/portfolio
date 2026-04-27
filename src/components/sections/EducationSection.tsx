"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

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
        <p className="text-center font-heading text-[56px] font-normal leading-tight" style={{ marginTop: 80 }}>
          {t("title")}
        </p>
      </motion.div>

      <div className="mt-10 space-y-8">
        {degrees.map((degree, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center justify-center gap-4 md:flex-row"
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            {/* University logo */}
            <div
              className="h-auto w-[200px] flex-shrink-0 overflow-hidden rounded-full border border-border p-2.5"
              style={{ boxShadow: "5px 5px 5px #d9dbdf" }}
            >
              <div className="flex h-[180px] w-full items-center justify-center rounded-full bg-primary/5">
                <Icon icon="lucide:graduation-cap" width={48} className="text-primary" />
              </div>
            </div>

            {/* Card body */}
            <div
              className="w-full rounded-[7px] border-b border-l border-r border-border md:w-auto md:flex-1"
              style={{
                boxShadow: "5px 5px 5px #d9dbdf",
                maxWidth: "100%",
              }}
            >
              {/* Header bar */}
              <div
                className="flex items-start justify-between rounded-t-[7px] px-2.5 py-2.5"
                style={{ backgroundColor: "#0E6BA877" }}
              >
                <div className="w-[80%]">
                  <p className="font-heading text-[23px] font-medium">{degree.university}</p>
                  <p className="mt-1.5 font-heading text-[18px] font-medium text-primary">{degree.major}</p>
                </div>
                <div className="w-[20%]">
                  <p className="text-right font-heading text-base text-text-light">{degree.period}</p>
                </div>
              </div>

              {/* Content */}
              <div className="px-2.5 py-2.5">
                <p className="text-base leading-relaxed text-text-light">{degree.courses}</p>
                {degree.honor && (
                  <p className="mt-2 flex items-center gap-1 text-sm font-medium text-primary">
                    <Icon icon="lucide:award" width={14} />
                    + {degree.honor}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
