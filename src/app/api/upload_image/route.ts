/*
 * @Author: linqibin
 * @Date: 2025-08-06 09:55:11
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 18:15:21
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
 
export async function POST(request: Request) {
  try {
    const formData = await request.formData(); 
    const fileList = formData.getAll("files")  as File[];
    
    if (!fileList || fileList.length  === 0) {
      return NextResponse.json( 
        { error: "请至少上传一个文件" },
        { status: 400 }
      );
    }
 
    // 支持的图片MIME类型 
    const allowedMimeTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "image/svg+xml"
    ];
 
    // 支持的图片文件扩展名 
    const allowedExtensions = [
      ".jpg", ".jpeg", ".png", 
      ".gif", ".webp", ".svg"
    ];
 
    const paths: string[] = [];
 
    // 使用Promise.all 处理多个文件上传 
    await Promise.all(fileList.map(async  (file) => {
      // 文件类型校验 
      if (!allowedMimeTypes.includes(file.type))  {
        throw new Error("仅支持JPEG、PNG、GIF、WEBP或SVG格式的图片");
      }
      
      const fileName = file.name.toLowerCase(); 
      // 文件扩展名校验 
      const isValidExtension = allowedExtensions.some(ext  => 
        fileName.endsWith(ext) 
      );
      
      if (!isValidExtension) {
        throw new Error("文件扩展名必须为.jpg、.jpeg、.png、.gif、.webp或.svg");
      }
 
      // 生成唯一文件名防止冲突 
      const timestamp = Date.now(); 
      const fileExt = path.extname(fileName); 
      const uniqueName = `${path.basename(fileName, fileExt)}_${timestamp}${fileExt}`;
      
      // 从manifest获取存储路径或使用默认路径
      const inputPath = `images/upload/${uniqueName}`;
      
      paths.push(uniqueName); 
      const outputPath = path.join(process.cwd(),  "public", inputPath);
      const dir = path.dirname(outputPath); 
      
      // 创建目录（如果不存在）
      if (!fs.existsSync(dir))  {
        fs.mkdirSync(dir,  { recursive: true });
      }
 
      // 写入文件 
      const buffer = Buffer.from(await  file.arrayBuffer()); 
      fs.writeFileSync(outputPath,  buffer);
    }));
 
    const result = "✅ 图片上传成功\n" + paths.join("\n");
 
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error(error); 
    const errorMessage = error instanceof Error ? error.message  : "❌ 图片上传出错";
    return NextResponse.json( 
      { error: errorMessage }, 
      { status: 400 }
    );
  }
}