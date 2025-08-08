/*
 * @Author: linqibin
 * @Date: 2025-07-28 16:22:33
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 09:04:33
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NextResponse } from "next/server";
// import scriptMap from "@/scripts/index.js";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export async function POST() {
  try {
    const { stdout, stderr } = await execAsync("node scripts/index.js");
    console.log(stdout)
    if (stderr) {
      console.error("Script  stderr:", stderr);
      return NextResponse.json({ error: stderr }, { status: 500 });
    }

    // 返回 JSON 响应
    return NextResponse.json(stdout, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "出错了" }, { status: 400 });
  }
}
