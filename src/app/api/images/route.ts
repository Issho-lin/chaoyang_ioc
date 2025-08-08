/*
 * @Author: linqibin
 * @Date: 2025-08-06 17:39:03
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 18:21:23
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { NextResponse } from "next/server";
import fs from 'fs/promises';
import path from 'path';
 
export async function GET(request: Request) {
  try {
    const url = new URL(request.url); 
    const params = Object.fromEntries(url.searchParams.entries()); 
    
    // 参数验证
    if (!params.name)  {
      return NextResponse.json( 
        { error: "缺少文件名参数" }, 
        { status: 400 }
      );
    }
 
    // 安全验证：防止目录遍历攻击 
    if (params.name.includes('../')  || params.name.includes('..\\'))  {
      return NextResponse.json( 
        { error: "非法文件名" }, 
        { status: 400 }
      );
    }
 
    const filePath = path.join( 
      process.cwd(),  
      "public/images/upload", 
      params.name  
    );
 
    // 检查文件是否存在 
    try {
      await fs.access(filePath); 
    } catch (err) {
      console.log('文件不存在:', err);
      return NextResponse.json( 
        { error: "文件不存在" }, 
        { status: 404 }
      );
    }
 
    // 读取文件内容
    const fileContent = await fs.readFile(filePath,  'utf-8');
    const fileExtension = path.extname(params.name).toLowerCase(); 
    
    // 设置Content-Type
    let contentType = 'application/octet-stream';
    switch(fileExtension) {
      case '.jpg':
      case '.jpeg':
        contentType = 'image/jpeg';
        break;
      case '.png':
        contentType = 'image/png';
        break;
      case '.gif':
        contentType = 'image/gif';
        break;
      case '.webp':
        contentType = 'image/webp';
        break;
      case '.svg':
        contentType = 'image/svg+xml'; // SVG的特殊MIME类型
        break;
    }
 
    // 特别处理SVG响应 
    if (fileExtension === '.svg') {
      return new NextResponse(fileContent, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Content-Disposition': `inline; filename="${params.name}"`, 
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      });
    }
 
    // 处理其他二进制图片
    const fileBuffer = await fs.readFile(filePath); 
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `inline; filename*=UTF-8''${encodeURIComponent(params.name)}`,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    });
 
  } catch (error) {
    console.error(' 服务器错误:', error);
    return NextResponse.json( 
      { error: "服务器内部错误" }, 
      { status: 500 }
    );
  }
}