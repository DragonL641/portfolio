// 根 Layout — 所有页面的 HTML 骨架
// 必须包含 <html>/<body>，否则 dev 模式下 redirect 和 error boundary 无法正常工作
import { Inter, Caveat, Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  variable: "--font-cjk-sc",
  display: "swap",
  preload: false,
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-signature",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      data-scroll-behavior="smooth"
      className={cn("antialiased", inter.variable, notoSansSC.variable, caveat.variable)}
    >
      <body className="flex min-h-screen flex-col bg-background font-body text-text">
        {children}
      </body>
    </html>
  );
}
