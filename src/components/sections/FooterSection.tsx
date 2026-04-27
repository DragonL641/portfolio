"use client";

import { useTranslations } from "next-intl";

export default function FooterSection() {
  const t = useTranslations();

  return (
    <footer className="mt-8">
      <p className="pb-6 text-center font-heading text-sm font-bold text-text-light">
        {t("footer.copyright")}
      </p>
    </footer>
  );
}
