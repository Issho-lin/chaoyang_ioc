/*
 * @Author: linqibin
 * @Date: 2025-07-29 11:02:41
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-08 09:16:11
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import Calendar from "@/components/Calendar"
import Weather from "@/components/Weather"
import { pw } from "@/utils"
import Link from "next/link"

const Header: React.FC = () => {
    return (
        <div
        className="w-screen absolute bg-cover bg-[url('/images/home/top.png')] top-0 left-0 z-6"
        style={{ height: pw(100) }}
      >
        <Link
          href="/"
          className="bg-contain bg-no-repeat bg-[url('/images/home/title.png')] absolute"
          style={{ width: pw(393), height: pw(41), top: pw(20), left: pw(44) }}
        ></Link>
        <div
          className="absolute flex items-center"
          style={{ right: pw(42), top: pw(15), height: pw(60) }}
        >
          <Calendar />
          <Weather />
        </div>
      </div>
    )
}
export default Header