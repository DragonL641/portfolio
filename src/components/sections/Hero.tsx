"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Download } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const t = useTranslations();

  const socialLinks = t.raw("socialLinks") as { name: string; url: string; icon: string }[];

  return (
    <div className="mx-auto w-[90%] px-[10px] pt-8 pb-4">
      <motion.div
        className="flex flex-col gap-8 md:flex-row md:items-center"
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
          <span className="text-[30px] font-medium text-text-light">
            {t("hero.greeting")}
          </span>
          <br />
          <span
            className="font-signature text-[40px] leading-none text-text md:text-[70px]"
            style={{ lineHeight: 1.1 }}
          >
            {t("hero.name")}
          </span>
          <br />
          <p className="mt-2 text-[20px] font-medium leading-tight text-text md:text-[40px] md:leading-[40px]">
            {t("hero.subtitle")}
          </p>

          {/* Social buttons */}
          <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded px-4 py-2 text-sm font-medium text-text-light transition-colors hover:bg-primary hover:text-white"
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
              className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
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
