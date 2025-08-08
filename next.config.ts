/*
 * @Author: linqibin
 * @Date: 2025-04-01 09:33:04
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-29 10:44:52
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import type { NextConfig } from "next";
// import pxToViewport from 'tailwindcss-px-to-viewport'

const nextConfig: NextConfig = {
  distDir: 'dist',
  basePath: '',
  images: {
    unoptimized: true
  }
};

export default nextConfig;
