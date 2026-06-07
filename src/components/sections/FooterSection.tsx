// 页脚 — 社交链接、回到顶部按钮、版权信息
"use client";

import { useTranslations } from "next-intl";
import { Icon } from "@iconify/react";
import { ArrowUp } from "lucide-react";

export default function FooterSection() {
  const t = useTranslations();
  const socialLinks = t.raw("socialLinks") as { name: string; url: string; icon: string }[];

  // window.scrollTo 是浏览器原生 API，不是 React 的
  // React 中可以直接调用浏览器 API，但要确保在客户端组件中（"use client"）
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
              // rel="noopener noreferrer" 防止新页面通过 window.opener 访问原页面（安全防护）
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
