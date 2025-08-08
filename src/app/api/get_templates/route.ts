import { NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";

async function readDirRecursivelyAsync(directory: string) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  let fileList: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      const subFiles = await readDirRecursivelyAsync(fullPath);
      fileList = fileList.concat(subFiles);
    } else {
      fileList.push(fullPath);
      console.log(fullPath, entry.name);
    }
  }

  return fileList;
}

export async function GET() {
  const directory = path.join(process.cwd(), "public");
  const dir = path.join(directory, "backup/data");

  const fileList = await readDirRecursivelyAsync(dir);

  const list = fileList.map((item) => ({
    fileName: item.replace(/\\/g, "/").split("/").pop(),
    filePath: item.replace(directory, "").replace(/\\/g, "/"),
  }))

  // 返回 JSON 响应
  return NextResponse.json(list, { status: 200 });
}
