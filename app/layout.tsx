import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STRYDA — Цитрусовый заряд. Чистая энергия.",
  description:
    "STRYDA — функциональный энергетический напиток с чистым составом: белок, электролиты, натуральный кофеин и ноль сахара.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="bg-ink text-white antialiased">{children}</body>
    </html>
  );
}
