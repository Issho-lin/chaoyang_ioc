/*
 * @Author: linqibin
 * @Date: 2025-04-01 10:05:19
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-09 16:46:06
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
const BASE_URL = '/mock/park';

// 园区概况
export async function getParkOverview(): Promise<ResParkOverview> {
  try {
    const response = await fetch(`${BASE_URL}/overview.json`);
    console.log(response)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 园区规划
export async function getParkPlanning(): Promise<ResParkPlanning[]> {
  try {
    const response = await fetch(`${BASE_URL}/planning.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json(); 
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 产业定位
export async function getIndustryOrientation(): Promise<ResIndustryOrientation> {
  try {
    const response = await fetch(`${BASE_URL}/industry-orientation.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 园区营收
export async function getParkRevenue(): Promise<ResParkRevenue[]> {
  try {
    const response = await fetch(`${BASE_URL}/revenue.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 楼宇概况
export async function getBuildingType(): Promise<ResBuildingType[]> {
  try {
    const response = await fetch(`${BASE_URL}/building-type.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 企业类型
export async function getEnterpriseType(): Promise<ResEnterpriseType[]> {
  try {
    const response = await fetch(`${BASE_URL}/enterprise-type.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 房源类型
export async function getHouseType(): Promise<ResHouseType[]> {
  try {
    const response = await fetch(`${BASE_URL}/house-type.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 房源状态
export async function getHouseStatus(): Promise<ResHouseStatus[]> {
  try {
    const response = await fetch(`${BASE_URL}/house-status.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 区域优势
export async function getAreaStrength(): Promise<ResAreaStrength> {
  try {
    const response = await fetch(`${BASE_URL}/strength.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 产业类型
export async function getIndustryType(): Promise<ResIndustryType[]> {
  try {
    const response = await fetch(`${BASE_URL}/industry-type.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 行业增长趋势
export async function getIndustryTendency(): Promise<ResIndustryTendency[]> {
  try {
    const response = await fetch(`${BASE_URL}/industry-tendency.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 设备统计
export async function getDeviceStatistics(): Promise<ResDeviceStatistic> {
  try {
    const response = await fetch(`${BASE_URL}/device-statistic.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 告警详情
export async function getAlarmDetails(): Promise<ResAlarmDetail> {
  try {
    const response = await fetch(`${BASE_URL}/alarm-detail.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 园区资讯
export async function getParkInformation(): Promise<ResParkInformation[]> {
  try {
    const response = await fetch(`${BASE_URL}/information.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 园区政策
export async function getParkPolicy(): Promise<ResParkPolicy[]> {
  try {
    const response = await fetch(`${BASE_URL}/policy.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 联系方式
export async function getContact(): Promise<ResContact[]> {
  try {
    const response = await fetch(`${BASE_URL}/contact.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

// 入驻流程
export async function getSettledProcess(): Promise<ResSettledProcess[]> {
  try {
    const response = await fetch(`${BASE_URL}/settled-process.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}