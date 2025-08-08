/*
 * @Author: linqibin
 * @Date: 2025-04-01 09:33:04
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-28 09:20:14
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
    'postcss-px-to-viewport-8-plugin': {
      viewportWidth: 1920, // 设计稿宽度（PC端常用1920，移动端用375）
      unitPrecision: 6,  // 转换精度（保留小数位）
      unitToConvert: 'px',  
      viewportUnit: "vw",  // 目标单位 
      selectorBlackList: [".ignore", "el-"], // 忽略转换的类名 
      minPixelValue: 1,    // 最小转换像素值
      exclude: [/node_modules/], // 忽略node_modules文件
    },
  }
};

export default config;
