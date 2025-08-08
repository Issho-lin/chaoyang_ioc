/*
 * @Author: linqibin
 * @Date: 2025-07-28 16:22:33
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-28 16:49:21
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NextResponse } from "next/server";
import generate_jwt from "@/jwt";

const apiHost = "nt4nmt4pgp.re.qweatherapi.com";

export async function GET(request: Request) {
    /**
     * cityCode: 城市编码
     */
  const url = new URL(request.url);
  const params = Object.fromEntries(url.searchParams.entries());
  console.log(params);
  if (!params.cityCode) {
    return NextResponse.json({ message: "参数错误", code: 500 }, { status: 200 });
  }
  const jwt = await generate_jwt();
  const response = await fetch(
    `https://${apiHost}/v7/weather/now?location=${params.cityCode}`,
    {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    }
  );
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  // 返回 JSON 响应
  return NextResponse.json(data, { status: 200 });
}
