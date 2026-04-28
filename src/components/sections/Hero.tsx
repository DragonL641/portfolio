"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Download } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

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
              <Button
                key={link.name}
                variant="outline"
                size="sm"
                asChild
              >
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Icon icon={link.icon} width={18} />
                  {link.name}
                </a>
              </Button>
            ))}
          </div>

          {/* Resume button */}
          <div className="mt-5">
            <Button asChild>
              <a
                href={t("hero.resumeLink")}
                download
                className="flex items-center gap-2"
              >
                <Download size={16} />
                {t("hero.resumeLabel")}
              </a>
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
