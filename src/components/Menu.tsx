/*
 * @Author: linqibin
 * @Date: 2025-07-10 17:40:32
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-30 16:37:48
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
"use client";
import { pw } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const modules = [
  {
    title: "园区概览",
    path: "/park",
    icon: "/images/home/park.png",
    activeIcon: "/images/home/park_active.png",
    width: 41,
    height: 41,
  },
  {
    title: "企业信息",
    path: "/enterprise",
    icon: "/images/home/enterprise.png",
    activeIcon: "/images/home/enterprise_active.png",
    width: 38,
    height: 38,
  },
  {
    title: "产业经济",
    path: "/industry",
    icon: "/images/home/industry.png",
    activeIcon: "/images/home/industry_active.png",
    width: 34,
    height: 34,
  },
  {
    title: "设备统计",
    path: "/equipment",
    icon: "/images/home/equipment.png",
    activeIcon: "/images/home/equipment_active.png",
    width: 35,
    height: 34,
  },
  {
    title: "能源低碳",
    path: "/energy",
    icon: "/images/home/energy.png",
    activeIcon: "/images/home/energy_active.png",
    width: 37,
    height: 46,
  },
];

const Menu: React.FC = () => {
  const [active, setActive] = useState('')
  return (
    <div
      className="bg-contain bg-no-repeat bg-[url('/images/home/menu_bg.png')] absolute left-2/4 -translate-x-2/4 flex justify-between items-end"
      style={{
        width: pw(982),
        height: pw(89),
        bottom: pw(67),
        paddingLeft: pw(100),
        paddingRight: pw(100),
        paddingBottom: pw(38),
      }}
    >
      {modules.map((item) => (
        <Link
          key={item.path}
          href={item.path}
          className="bg-contain bg-no-repeat bg-[url('/images/home/item.png')] relative hover:bg-[url('/images/home/item_active.png')] cursor-pointer menu-item"
          style={{ width: pw(106), height: pw(95) }}
          onMouseEnter={() => {
            setActive(item.path)
          }}
          onMouseLeave={() => {
            setActive('')
          }}
        >
          <Image
            className="absolute absolute left-2/4 -translate-x-2/4 top-0"
            src={active === item.path ? item.activeIcon : item.icon}
            width={0}
            height={0}
            alt={item.title}
            style={{ width: pw(item.width) }}
          />
          <span
            className="font-serif text-white absolute left-2/4 -translate-x-2/4 text-nowrap font-bold linear-text"
            style={{
              fontSize: pw(23),
              bottom: pw(-12),
            }}
          >
            {item.title}
          </span>
        </Link>
      ))}
    </div>
  );
};
export default Menu;
