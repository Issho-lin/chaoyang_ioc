/*
 * @Author: linqibin
 * @Date: 2025-04-01 09:33:04
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-08 09:11:00
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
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
  title: "潮阳园区IOC大屏 | 海门印染园区",
  description: "潮阳园区IOC大屏，海门印染园区",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-hidden`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
