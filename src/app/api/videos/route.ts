/*
 * @Author: linqibin
 * @Date: 2025-08-06 18:04:09
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 18:22:24
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NextResponse } from "next/server";
import fs from "fs/promises";
import { createReadStream } from "fs";
import path from "path";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const params = Object.fromEntries(url.searchParams.entries());

    // 1. 参数验证
    if (!params.name) {
      return NextResponse.json({ error: "缺少文件名参数" }, { status: 400 });
    }

    // 2. 安全防护
    const safeName = path
      .normalize(params.name)
      .replace(/^(\.\.(\/ |\\|$))+/, "");
    const filePath = path.join(
      process.cwd(),
      "public/videos", // 建议视频单独存放目录
      safeName
    );

    // 3. 文件存在性检查
    try {
      await fs.access(filePath);
    } catch {
      return NextResponse.json({ error: "视频文件不存在" }, { status: 404 });
    }

    // 4. 视频类型识别
    const ext = path.extname(safeName).toLowerCase();
    const videoTypes = {
      ".mp4": "video/mp4",
      ".webm": "video/webm",
      ".mov": "video/quicktime",
      ".avi": "video/x-msvideo",
    };

    // 5. 流式传输实现
    const fileStats = await fs.stat(filePath);
    const fileStream = createReadStream(filePath);
    const response = new NextResponse(fileStream as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type":
          videoTypes[ext as keyof typeof videoTypes] ||
          "application/octet-stream",
        "Content-Length": fileStats.size.toString(),
        'Content-Disposition': `inline; filename*=UTF-8''${encodeURIComponent(params.name)}`,
        "Accept-Ranges": "bytes", // 支持断点续传
        "Cache-Control": "public, max-age=604800", // 7天缓存
      },
    });

    return response;
  } catch (error) {
    console.error(`[${new Date().toISOString()}] 视频处理错误:`, error);
    return NextResponse.json({ error: "视频服务不可用" }, { status: 500 });
  }
}
