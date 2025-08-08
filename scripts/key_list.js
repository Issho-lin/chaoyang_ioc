/*
 * @Author: linqibin
 * @Description: 读取Excel文件并转换为标准化JSON格式后写入文件
 * @LastEditTime: 2025-08-05 15:16:35
 */
import XLSX from "xlsx";
import path from "path";
import fs from "fs";
import fileMap from "./manifest.js";
import { keyMap } from './key_map.js'

function classifyData(data) {
  const result = {};
  
  // 遍历数组中的每个对象 
  data.forEach(item  => {
    // 遍历对象的每个属性 
    Object.keys(item).forEach(key  => {
      // 如果结果对象中没有该属性，则初始化一个空数组 
      if (!result[key]) {
        result[key] = [];
      }
      // 将当前值添加到对应属性的数组中（过滤掉空值）
      if (item[key]) {
        result[key].push(item[key]);
      }
    });
  });
  
  return result;
}


function main(fileName) {
  const inputPath = path.join(process.cwd(), fileMap[fileName]["inputPath"]);
  const outputPath = path.join(process.cwd(), fileMap[fileName]["outputPath"]);

  let data = {};
  let json = "";

  try {
    const workbook = XLSX.readFile(inputPath);

    workbook.SheetNames.forEach((sheetName) => {
      const rawData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
      const transformedData = rawData.map((item) => {
        const newItem = {};
        for (const [oldKey, value] of Object.entries(item)) {
          const newKey = keyMap[oldKey] ?? oldKey; // 使用nullish coalescing避免0/false被覆盖
          newItem[newKey] = value;
        }
        return newItem;
      });
      if (fileMap[fileName]["sheetMap"]) {
        data[fileMap[fileName]["sheetMap"][sheetName]] = classifyData(transformedData);
      } else {
        json = JSON.stringify(classifyData(transformedData), null, 2);
      }
    });

    if (Object.keys(data).length) {
      json = JSON.stringify(data, null, 2);
    }
    console.log(json);

    fs.writeFileSync(outputPath, json, { encoding: "utf8", flag: "w" });
    console.log(`✅  数据已成功写入 ${outputPath}`);
  } catch (error) {
    console.error("❌  处理过程中发生错误:", error.message);
    process.exit(1);
  }
}

// main("成果及事件");
export default main;
