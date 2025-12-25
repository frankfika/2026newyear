import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "2026见 - 链上时间胶囊",
  description: "写给未来的自己，封存2025的记忆，2026年1月1日解锁。AI赋能 + 链上存证，让时间见证你的成长。",
  keywords: ["时间胶囊", "跨年", "2026", "Web3", "AI", "链上存证"],
  authors: [{ name: "2026见" }],
  openGraph: {
    title: "2026见 - 链上时间胶囊",
    description: "写给未来的自己，封存2025的记忆",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
