// 根 Layout — passthrough，将 <html>/<body> 下沉到 locale layout
// 根 layout 无法访问 [locale] 参数，所以不在这里渲染 HTML shell
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
