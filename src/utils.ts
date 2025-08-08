/*
 * @Author: linqibin
 * @Date: 2025-07-28 09:11:12
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-31 09:30:30
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
export const pw = (px: number, designWidth = 1920) => {
  return `${Number((px / designWidth) * 100).toFixed(2)}vw`;
};

export const cfz = (fz: number) => {
  if (typeof window === 'undefined') {
    return fz
  }
  return (window.innerWidth / 1920) * fz
}