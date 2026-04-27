"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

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
        <p className="text-center font-heading text-[56px] font-normal leading-tight" style={{ marginTop: 80 }}>
          {t("title")}
        </p>
      </motion.div>

      {sections.map((section, si) => (
        <div key={si} className="mt-10">
          <p className="mb-6 text-center text-[30px] font-normal text-text-light">
            {section.title}
          </p>

          <div className="flex flex-col">
            {section.items.map((item, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center md:flex-row md:items-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                {/* Stepper */}
                <div className="hidden flex-col items-center md:flex" style={{ marginTop: -10 }}>
                  <div
                    className="flex h-[100px] w-[100px] flex-shrink-0 items-center justify-center overflow-hidden rounded-full border border-border"
                    style={{ boxShadow: "4px 3px 20px -2px grey" }}
                  >
                    <Icon icon="lucide:building-2" width={40} className="text-primary" />
                  </div>
                  {i < section.items.length - 1 && (
                    <div className="h-[60px] w-[2px] bg-primary/30" />
                  )}
                </div>

                {/* Arrow */}
                <div className="hidden md:block" style={{ marginTop: 35, marginLeft: 8, marginRight: -4 }}>
                  <div
                    className="h-0 w-0"
                    style={{
                      borderLeft: "15px solid #0E6BA8",
                      borderTop: "15px solid transparent",
                      borderBottom: "15px solid transparent",
                    }}
                  />
                </div>

                {/* Card */}
                <div
                  className="mb-5 flex-1 rounded-[10px] p-2.5"
                  style={{
                    boxShadow: "4px 3px 20px -2px grey",
                    minWidth: 275,
                  }}
                >
                  <div className="flex items-start justify-between px-2.5 pt-2">
                    <div>
                      <p className="font-heading text-base font-medium">{item.role}</p>
                      <p className="text-sm text-text-light">{item.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-text-light">{item.period}</p>
                      <p className="text-sm text-text-light">{item.location}</p>
                    </div>
                  </div>
                  <p className="px-2.5 pb-2.5 pt-1 text-sm leading-relaxed text-text-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
