// 根路由 — 访问 / 时重定向到默认语言 /zh-CN
// redirect() 是服务端重定向（类似 Spring 的 return "redirect:/zh-CN"）
import { redirect } from "next/navigation";

export default function RootPage() {
  redirect("/zh-CN");
}
