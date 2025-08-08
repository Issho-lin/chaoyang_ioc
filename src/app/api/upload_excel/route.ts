/*
 * @Author: linqibin
 * @Date: 2025-07-28 16:22:33
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 10:10:49
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NextResponse } from "next/server";
// import scriptMap from "@/scripts/index.js";
import fileMap from "@/manifest";
import path from "path";
import fs from "fs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const fileList = formData.getAll("files") as File[];
    if (!fileList || fileList.length === 0) {
      return NextResponse.json(
        { error: "请至少上传一个文件" },
        { status: 400 }
      );
    }
    const allowedMimeTypes = [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];

    const paths: string[] = [];

    fileList.forEach(async (file) => {
      // 文件类型校验
      if (!allowedMimeTypes.includes(file.type)) {
        return NextResponse.json(
          { error: "仅支持Excel文件(.xls, .xlsx)" },
          { status: 400 }
        );
      }
      const fileName = file.name;
      // 文件扩展名校验
      if (!fileName.endsWith(".xls") && !fileName.endsWith(".xlsx")) {
        return NextResponse.json(
          { error: "文件扩展名必须为.xls或.xlsx" },
          { status: 400 }
        );
      }
      const fileKey = fileName.split(".")[0];
      const inputPath = fileMap[fileKey as keyof typeof fileMap];
      paths.push(inputPath);
      const outputPath = path.join(process.cwd(), inputPath);
      const dir = path.dirname(outputPath);
      console.log(dir);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      // // 写入文件
      fs.writeFileSync(outputPath, Buffer.from(await file.arrayBuffer()));
    });

    const result = "✅ 文件上传成功\n" + paths.join("\n");

    // 返回 JSON 响应
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "❌ 出错了" }, { status: 400 });
  }
}
