/*
 * @Author: linqibin
 * @Description: 读取Excel文件并转换为标准化JSON格式后写入文件
 * @LastEditTime: 2025-08-05 18:28:38
 */
import XLSX from "xlsx";
import path from "path";
import fs from "fs";
import fileMap from "./manifest.js";
import { keyMap } from './key_map.js'


function main(fileName) {
  const inputPath = path.join(process.cwd(), fileMap[fileName]["inputPath"]);
  const outputPath = path.join(process.cwd(), fileMap[fileName]["outputPath"]);

  try {
    const workbook = XLSX.readFile(inputPath);

    const res = workbook.SheetNames.map((sheetName) => {
      const rawData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
      const transformedData = rawData.map((item) => {
        const newItem = {};
        for (const [oldKey, value] of Object.entries(item)) {
          const newKey = keyMap[oldKey] ?? oldKey; // 使用nullish coalescing避免0/false被覆盖
          newItem[newKey] = value;
        }
        return newItem;
      });
      const x = transformedData.map(item => item.x)
      return Object.keys(transformedData[0]).filter(k => k !== 'x').map(k => ({
        title: k,
        x,
        data: transformedData.map(item => item[k])
      }))
    });

    const json = JSON.stringify(res[0], null, 2);

    fs.writeFileSync(outputPath, json, { encoding: "utf8", flag: "w" });
    console.log(`✅  数据已成功写入 ${outputPath}`);
  } catch (error) {
    console.error("❌  处理过程中发生错误:", error.message);
    process.exit(1);
  }
}

// main("用水设备统计");
export default main;
