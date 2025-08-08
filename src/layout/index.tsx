/*
 * @Author: linqibin
 * @Date: 2025-07-29 11:08:50
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-08 08:52:52
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
"use client";

import { pw } from "@/utils";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div
      className="relative bg-contain bg-no-repeat bg-[url('/images/park/bg.png')] h-screen overflow-auto scroll-bar-0"
      style={{ paddingTop: pw(100), backgroundSize: "100vw 100vh" }}
    >
      {children}
      <div
        className="bg-contain bg-no-repeat bg-[url('/images/home/bottom.png')] m-auto"
        style={{ width: pw(1888), height: pw(20), marginTop: pw(20) }}
      ></div>
    </div>
  );
};
export default Layout;
