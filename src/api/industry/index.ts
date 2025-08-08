/*
 * @Author: linqibin
 * @Date: 2025-04-01 10:05:29
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-05 15:01:47
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
const BASE_URL = '/mock/industry';

// 产业价值
export async function getIndustryWorth(): Promise<ResIndustryWorth[]> {
  try {
    const response = await fetch(`${BASE_URL}/industry-worth.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取产业价值失败: ${error}`);
  }
}

// 园区营收
export async function getParkRevenue(): Promise<ResParkRevenue[]> {
  try {
    const response = await fetch(`${BASE_URL}/park-revenue.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取园区营收失败: ${error}`);
  }
}

// 营收占比
export async function getRevenueRatio(): Promise<ResRevenueRatio[]> {
  try {
    const response = await fetch(`${BASE_URL}/revenue-ratio.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取营收占比失败: ${error}`);
  }
}

// 近三年营收
export async function getThreeYearsRevenue(): Promise<ResYearsRevenue[]> {
  try {
    const response = await fetch(`${BASE_URL}/years-revenue.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取近三年营收失败: ${error}`);
  }
}

// 营收数据
export async function getRevenueData(): Promise<ResRevenueData[]> {
  try {
    const response = await fetch(`${BASE_URL}/revenue-data.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取营收数据失败: ${error}`);
  }
}

// 税收数据
export async function getTaxData(): Promise<ResTaxData[]> {
  try {
    const response = await fetch(`${BASE_URL}/tax-data.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取税收数据失败: ${error}`);
  }
}

// 园区成果
export async function getParkAchievement(): Promise<ResAchievement> {
  try {
    const response = await fetch(`${BASE_URL}/achievement-event.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.park;
  } catch (error) {
    throw new Error(`获取园区成果失败: ${error}`);
  }
}

// 企业成果
export async function getEnterpriseAchievement(): Promise<ResAchievement> {
  try {
    const response = await fetch(`${BASE_URL}/achievement-event.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.enterprise;
  } catch (error) {
    throw new Error(`获取企业成果失败: ${error}`);
  }
}

// 年度事件
export async function getAnnualEvent(): Promise<ResAchievement> {
  try {
    const response = await fetch(`${BASE_URL}/achievement-event.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.events;
  } catch (error) {
    throw new Error(`获取年度事件失败: ${error}`);
  }
}

// 运营成果
export async function getOperationAchievement(): Promise<ResAchievement> {
  try {
    const response = await fetch(`${BASE_URL}/achievement-event.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    } 
    const data = await response.json();
    return data.operation;
  } catch (error) {
    throw new Error(`获取运营成果失败: ${error}`);
  }
}

// 成果及事件
export async function getAchievementEvents(): Promise<ResAchievementEvent> {
  try {
    const response = await fetch(`${BASE_URL}/achievement-event.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    } 
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取运营成果失败: ${error}`);
  }
}

// 明星方案
export async function getScheme(): Promise<ResScheme[]> {
  try {
    const response = await fetch(`${BASE_URL}/scheme.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取明星方案失败: ${error}`);
  }
}

// 品牌建设
export async function getBrandBuilding(): Promise<ResBrandBuilding[]> {
  try {
    const response = await fetch(`${BASE_URL}/brand-building.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取品牌建设失败: ${error}`);
  }
}