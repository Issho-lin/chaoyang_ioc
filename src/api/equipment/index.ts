/*
 * @Author: linqibin
 * @Date: 2025-04-01 10:05:39
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 17:29:29
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
const BASE_URL = '/mock/equipment';

// 设备概览
export async function getDeviceOverview(): Promise<ResDeviceOverview[]> {
  try {
    const response = await fetch(`${BASE_URL}/device-overview.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取设备数据失败: ${error}`);
  }
}

// 新增设备趋势
export async function getNewDeviceTrend(): Promise<ResDeviceTrend[]> {
  try {
    const response = await fetch(`${BASE_URL}/device-trend.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取新增设备趋势数据失败: ${error}`);
  }
}

// 设备类型
export async function getDeviceType(): Promise<ResDeviceType[]> {
  try {
    const response = await fetch(`${BASE_URL}/device-type.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取设备类型数据失败: ${error}`);
  }
}

// 实时在线
export async function getRealtimeOnline(): Promise<ResRealtimeOnline[]> {
  try {
    const response = await fetch(`${BASE_URL}/realtime-online.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取设备类型数据失败: ${error}`);
  }
}

// 7天运营情况
export async function getWeekOperation(): Promise<ResExhaustDeviceStatistic["weeks"]> {
  try {
    const response = await fetch(`${BASE_URL}/week-operation.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取设备类型数据失败: ${error}`);
  }
}

// 告警类型
export async function getAlarmType(): Promise<ResAlarmType> {
  try {
    const response = await fetch(`${BASE_URL}/alarm-type.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    } 
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取告警类型数据失败: ${error}`);
  }
}

// 新增告警趋势
export async function getNewAlarmTrend(): Promise<ResAlarmTrend[]> {
  try {
    const response = await fetch(`${BASE_URL}/alarm-trend.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取新增告警趋势数据失败: ${error}`);
  }
}

// 告警总数
export async function getAlarmCount(): Promise<ResAlarmCount> {
  try {
    const response = await fetch(`${BASE_URL}/alarm-count.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取告警总数数据失败: ${error}`);
  }
}

// 告警详情
export async function getAlarmDetail(): Promise<ResEquipAlarmDetail> {
  try {
    const response = await fetch(`${BASE_URL}/alarm-detail.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取告警详情数据失败: ${error}`);
  }
}

// 重点设备监控
export async function getFocusDeviceStatus(): Promise<ResFocusDeviceStatus[]> {
  try {
    const response = await fetch(`${BASE_URL}/focus-device-status.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取重点设备监控数据失败: ${error}`);
  }
}

// 工单总览
export async function getWorkOrderOverview(): Promise<ResWorkOrderOverview> {
  try {
    const response = await fetch(`${BASE_URL}/work-order-overview.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取工单总览数据失败: ${error}`);
  }
}

// 工单统计
export async function getWorkOrderStatistic(): Promise<ResWorkOrderStatistic> {
  try {
    const response = await fetch(`${BASE_URL}/work-order-statistic.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取工单统计数据失败: ${error}`);
  }
}