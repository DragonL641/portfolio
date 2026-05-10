"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const t = useTranslations("languageSwitcher");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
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
