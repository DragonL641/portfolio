// 全局 Provider 容器 — 类似 Spring 的 @Configuration，集中管理全局上下文
// 目前是透传（passthrough），未来可在这里包裹 ThemeProvider、QueryClientProvider 等
// 每个 Provider 都是一个 React Context，向子组件树注入数据/功能
"use client";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
