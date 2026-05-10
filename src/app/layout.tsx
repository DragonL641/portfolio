import { Inter, Caveat, Noto_Sans_SC, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-cjk-sc",
  display: "swap",
});

const notoSansKR = Noto_Sans_KR({
  variable: "--font-cjk-kr",
  display: "swap",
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
      lang="zh-CN"
      data-scroll-behavior="smooth"
      className={cn("antialiased", inter.variable, notoSansSC.variable, notoSansKR.variable, caveat.variable)}
    >
      <body className="flex min-h-screen flex-col bg-background font-body text-text">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
