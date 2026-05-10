"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Icon } from "@iconify/react";
import { Download } from "lucide-react";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";

export default function Hero() {
  const t = useTranslations();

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
            alt="Profile"
            width={400}
            height={400}
            className="h-auto w-full max-w-[400px] rounded-lg object-cover"
          />
        </motion.div>

        {/* Right: Text */}
        <div className="flex-1 text-center md:text-left">
          <span className="text-xl font-medium text-text-light md:text-2xl">
            {t("hero.greeting")}
          </span>
          <br />
          <span
            className="font-signature text-[40px] leading-none text-text tracking-[-0.03em] md:text-[64px]"
            style={{ lineHeight: 1.1 }}
          >
            {t("hero.name")}
          </span>
          <br />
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
