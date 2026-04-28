"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Mountain, ChefHat, Camera, BookOpen } from "lucide-react";

const contactIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "lucide:mail": Mail,
  "lucide:phone": Phone,
  "lucide:map-pin": MapPin,
};

const interestIconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  "lucide:mountain": Mountain,
  "lucide:chef-hat": ChefHat,
  "lucide:camera": Camera,
  "lucide:book-open": BookOpen,
};

export default function AboutSection() {
  const t = useTranslations("about");
  const bioParagraphs = t.raw("bioParagraphs") as string[];
  const contact = t.raw("contact") as {
    email: { label: string; value: string };
    phone: { label: string; value: string };
    location: { label: string; value: string };
  };
  const interests = t.raw("interests") as { name: string; icon: string }[];

  const contactItems = [
    { value: contact.email.value, label: contact.email.label, icon: "lucide:mail", href: `mailto:${contact.email.value}` },
    { value: contact.phone.value, label: contact.phone.label, icon: "lucide:phone", href: `tel:${contact.phone.value}` },
    { value: contact.location.value, label: contact.location.label, icon: "lucide:map-pin", href: "#" },
  ];

  return (
    <div className="mx-auto w-[90%] px-[10px] py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-heading text-[56px] font-normal leading-tight text-text">
          {t("title")}
        </p>
        <p className="mt-2 text-xl font-medium text-primary">{t("eyebrow")}</p>
      </motion.div>

      <div className="mt-8 flex flex-col gap-10 md:flex-row">
        {/* Bio */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {bioParagraphs.map((p, i) => (
            <p key={i} className="mb-4 text-base leading-relaxed text-text-light">
              {p}
            </p>
          ))}
        </motion.div>

        {/* Contact card */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="shadow-[5px_5px_5px_var(--color-card-shadow)] rounded-[7px] border border-border p-5">
            <div className="rounded-t-[7px] bg-primary px-3 py-2.5">
              <span className="text-sm font-medium text-white">{t("contactTitle")}</span>
            </div>
            <div className="mt-4 space-y-4">
              {contactItems.map((item) => {
                const IconComp = contactIconMap[item.icon];
                const inner = (
                  <>
                    {IconComp && <IconComp size={18} className="text-text-light" />}
                    <div>
                      <span className="text-xs text-text-light">{item.label}: </span>
                      <span className="text-sm font-medium">{item.value}</span>
                    </div>
                  </>
                );
                return item.href === "#" ? (
                  <div key={item.label} className="flex items-center gap-3">{inner}</div>
                ) : (
                  <a key={item.label} href={item.href} className="flex items-center gap-3 transition-colors hover:text-primary">{inner}</a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interests */}
      <motion.div
        className="mt-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <p className="mb-3 text-lg font-medium text-primary">+ {t("interestsTitle")}</p>
        <div className="flex flex-wrap gap-3">
          {interests.map((interest) => {
            const IconComp = interestIconMap[interest.icon];
            return (
              <span key={interest.name} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-primary hover:text-primary">
                {IconComp && <IconComp size={16} />}
                {interest.name}
              </span>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
