import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import SinglePageApp from "@/components/SinglePageApp";

// generateStaticParams 告诉 Next.js 在构建时预生成哪些页面（SSG）
// 返回 [{ locale: "zh-CN" }, { locale: "en" }]，构建后生成两个静态 HTML
export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// async 函数 = Server Component（默认），在服务端/构建时执行，不会打包到客户端 JS
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // 设置当前请求的语言环境，供 next-intl 读取翻译
  setRequestLocale(locale);

  return <SinglePageApp />;
}
