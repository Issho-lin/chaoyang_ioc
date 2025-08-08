/*
 * @Author: linqibin
 * @Date: 2025-04-01 09:33:04
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-08 08:57:21
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import "./page.css";
import Menu from "@/components/Menu";
import { pw } from "@/utils";

export default function Home() {
  return (
    <div className="home-page w-screen h-screen overflow-hidden relative select-none">
      <div
        className="w-screen h-screen min-h-[919] absolute bg-[url('/images/home/bg.png')]"
        style={{ backgroundSize: "100vw 100vh" }}
      ></div>
      <div
        className="w-screen h-screen min-h-[919] absolute bg-[url('/images/home/mask.png')]"
        style={{ backgroundSize: "100vw 100vh" }}
      ></div>
      <div
        className="w-screen h-screen min-h-[919] absolute bg-[url('/images/home/light.png')]"
        style={{ backgroundSize: "100vw 100vh" }}
      ></div>
      {/* <Header /> */}
      <Menu />
      <div
        className="bg-contain bg-no-repeat bg-[url('/images/home/bottom.png')] absolute left-2/4 -translate-x-2/4"
        style={{ width: pw(1888), height: pw(20), bottom: pw(11) }}
      ></div>
    </div>
  );
}
