// Hero 首屏 — 个人照片、姓名、社交链接、简历下载按钮
"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Icon } from "@iconify/react"; // Iconify：按需加载图标（支持 FontAwesome、Material Design 等图标集）
import { Download } from "lucide-react"; // Lucide：轻量 SVG 图标库，类似 Feather Icons
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";

export default function Hero() {
  const t = useTranslations();

  // t.raw() 返回原始 JSON 数据（数组/对象），不经过翻译处理
  // t() 返回翻译后的字符串
  const socialLinks = t.raw("socialLinks") as { name: string; url: string; icon: string }[];

  return (
    <div className="mx-auto max-w-[1200px] px-6 pt-16 pb-8 md:pt-24 md:pb-12">
      <motion.div
        className="flex flex-col gap-10 md:flex-row md:items-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Left: Photo */}
        <motion.div
          className="flex flex-1 items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <Image
            src="/portfolio/images/hero.png"
            alt="Liu Ziyi"
            width={400}
            height={400}
            priority
            className="h-auto w-full max-w-[400px] rounded-lg object-cover"
          />
        </motion.div>

        {/* Right: Text */}
        <div className="flex-1 text-center md:text-left">
          <p className="text-xl font-medium text-text-light md:text-2xl">
            {t("hero.greeting")}
          </p>
          <h1
            className="font-signature text-[40px] text-text tracking-[-0.03em] md:text-[64px]"
            style={{ lineHeight: 1.1 }}
          >
            {t("hero.name")}
          </h1>
          <p className="heading-display mt-3 text-xl font-semibold leading-tight tracking-[-0.5px] text-text md:text-[32px] md:leading-[1.2]">
            {t("hero.subtitle")}
          </p>

          {/* Social buttons */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
                className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-text-light transition-colors hover:bg-background-alt hover:text-text"
              >
                <Icon icon={link.icon} width={18} />
                {link.name}
              </a>
            ))}
          </div>

          {/* Resume button */}
          <div className="mt-5">
            <a
              href={t("hero.resumeLink")}
              download
              // buttonVariants() 是 CVA 样式工厂，返回按钮的 class 字符串，可附加自定义 className
              // 这样 <a> 标签也能拥有按钮的外观，无需用 <Button> 组件包裹
              className={buttonVariants({ className: "flex items-center gap-2" })}
            >
              <Download size={16} />
              {t("hero.resumeLabel")}
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
