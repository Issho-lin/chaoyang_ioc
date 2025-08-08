/*
 * @Author: linqibin
 * @Date: 2025-04-01 10:05:34
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-14 14:35:39
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
const BASE_URL = '/mock/energy';

// 能源数据
export async function getEnergyData(): Promise<ResEnergyData[]> {
  try {
    const response = await fetch(`${BASE_URL}/energy-data.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取能源数据失败: ${error}`);
  }
}

// 2024企业用电量
export async function getElectricityUsage(): Promise<ResEnergyUsage> {
  try {
    const response = await fetch(`${BASE_URL}/electricity-usage.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取2024企业用电量失败: ${error}`);
  }
}

// 2024年企业用水量
export async function getWaterUsage(): Promise<ResEnergyUsage> {
  try {
    const response = await fetch(`${BASE_URL}/water-usage.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    } 
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取2024年企业用水量失败: ${error}`);
  }
}

// 用电分析
export async function getElectricityAnalysis(): Promise<ResEnergyAnalyse> {
  try {
    const response = await fetch(`${BASE_URL}/electricity-analyse.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取用电分析失败: ${error}`);
  }
}

// 用水分析
export async function getWaterAnalysis(): Promise<ResEnergyAnalyse> {
  try {
    const response = await fetch(`${BASE_URL}/water-analyse.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取用水分析失败: ${error}`);
  }
}

// 用电统计
export async function getElectricityStatistic(): Promise<ResEnergyStatistic[]> {
  try {
    const response = await fetch(`${BASE_URL}/electricity-statistic.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    } 
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取用电设备统计失败: ${error}`);
  }
}

// 用水统计
export async function getWaterStatistic(): Promise<ResEnergyStatistic[]> {
  try {
    const response = await fetch(`${BASE_URL}/water-statistic.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取用水设备统计失败: ${error}`);
  }
}

// 重点设备统计
export async function getFocusDeviceStatistic(): Promise<ResFocusDeviceStatistic[]> {
  try {
    const response = await fetch(`${BASE_URL}/focus-device-statistic.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    } 
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取重点设备统计失败: ${error}`);
  }
}

// 排污统计
export async function getExhaustStatistic(): Promise<ResExhaustStatistic> {
  try {
    const response = await fetch(`${BASE_URL}/exhaust-statistic.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取排污统计失败: ${error}`);
  }
}

// 排污设施统计
export async function getExhaustDeviceStatistic(): Promise<ResExhaustDeviceStatistic> {
  try {
    const response = await fetch(`${BASE_URL}/exhaust-device-statistic.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取排污设施统计失败: ${error}`);
  }
}