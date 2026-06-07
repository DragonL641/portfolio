// 关于我区块 — 个人简介 + 联系方式卡片
"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";

// Record<string, T> 是 TypeScript 的索引签名类型，类似 Map<String, Class<...>>
// 把图标标识符映射到实际的 React 组件
const contactIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "lucide:mail": Mail,
  "lucide:phone": Phone,
  "lucide:map-pin": MapPin,
};

export default function AboutSection() {
  // useTranslations("about") 指定命名空间，后续 t("title") 对应 about.title
  const t = useTranslations("about");
  // t.raw() 取原始 JSON 数据，as 是类型断言（类似 Java 的强转）
  const bioParagraphs = t.raw("bioParagraphs") as string[];
  const contact = t.raw("contact") as {
    email: { label: string; value: string };
    phone: { label: string; value: string };
    location: { label: string; value: string };
  };
  const contactItems = [
    { value: contact.email.value, label: contact.email.label, icon: "lucide:mail", href: `mailto:${contact.email.value}` },
    { value: contact.phone.value, label: contact.phone.label, icon: "lucide:phone", href: `tel:${contact.phone.value}` },
    { value: contact.location.value, label: contact.location.label, icon: "lucide:map-pin", href: "#" },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20">
      {/* whileInView：元素进入视口时触发动画（类似 Intersection Observer API） */}
      {/* viewport={{ once: true }}：只触发一次，避免反复动画 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center">
          <h2 className="heading-display font-heading text-[48px] font-bold leading-tight tracking-[-1.5px] text-text">
            {t("title")}
          </h2>
          <p className="mt-2 text-lg font-semibold text-primary">{t("eyebrow")}</p>
        </div>
      </motion.div>

      <div className="mt-10 flex flex-col gap-10 md:flex-row">
        {/* Bio */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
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
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="rounded-xl border border-border p-5 shadow-[var(--shadow-card)]">
            <div className="rounded-lg bg-accent px-4 py-2.5">
              <span className="text-sm font-semibold text-primary">{t("contactTitle")}</span>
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

    </div>
  );
}
