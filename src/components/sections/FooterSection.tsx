"use client";

import { useTranslations } from "next-intl";
import { Icon } from "@iconify/react";
import { ArrowUp } from "lucide-react";

export default function FooterSection() {
  const t = useTranslations();
  const socialLinks = t.raw("socialLinks") as { name: string; url: string; icon: string }[];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mx-auto max-w-[1200px] px-6 py-12">
      <div className="flex flex-col items-center gap-6">
        {/* Social links */}
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-light transition-colors hover:border-primary hover:text-primary"
            >
              <Icon icon={link.icon} width={18} />
            </a>
          ))}
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-light transition-colors hover:text-primary"
        >
          <ArrowUp size={14} />
          {t("footer.backToTop")}
        </button>

        {/* Copyright */}
        <p className="text-center font-heading text-sm text-gray">
          {t("footer.copyright")}
        </p>
      </div>
    </footer>
  );
}
