// 语言切换器 — 在中/英之间切换，使用 next-intl 的客户端路由
"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation"; // 从 i18n/navigation 导出，自动处理 locale 前缀
import { routing } from "@/i18n/routing"; // 共享的语言配置，单一数据源

export default function LanguageSwitcher() {
  const t = useTranslations("languageSwitcher");
  // useLocale() 获取当前语言（从 NextIntlClientProvider Context 中读取）
  const locale = useLocale();
  // useRouter() 是 next-intl 封装的路由器，支持 locale 切换
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    // router.replace() 客户端路由跳转（不刷新页面，类似 SPA 的 pushState）
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-0.5 rounded-2xl bg-background-alt p-1">
      {routing.locales.map((loc) => (
        <button
          key={loc}
          onClick={() => switchLocale(loc)}
          className={`flex h-9 w-11 items-center justify-center rounded-xl text-xs font-semibold transition-colors ${
            locale === loc
              ? "bg-primary text-text-inverse"
              : "text-text-light hover:text-text"
          }`}
          aria-label={loc === "zh-CN" ? "Switch to Chinese" : "Switch to English"}
          aria-current={locale === loc ? "true" : undefined}
        >
          {t(loc === "zh-CN" ? "zh" : "en")}
        </button>
      ))}
    </div>
  );
}
