/*
 * @Author: linqibin
 * @Date: 2025-07-11 11:03:40
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-05 11:05:38
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
declare interface ResEnergyData {
    title: string;
    data: {
        name: string;
        value: number;
        unit: string;
    }[]
}

declare interface ResEnergyUsage {
    title: string;
    data: {
        enterpriseName: string;
        usage: number;
        unit: string;
    }[]
}

declare interface ResEnergyAnalyse {
    month: {x: string, y: number}[];
    year: {x: string, y: number}[];
    unit: string;
}

declare interface ResEnergyStatistic {
    title: string;
    x: string[];
    data: number[];
}

declare interface ResFocusDeviceStatistic {
    deviceName: string;
    totalUsage: string;
    monthUsage: string;
    unit: string;
    icon: string;
}

declare interface ResExhaustStatistic {
    statistic: {
        name: string;
        value: number;
        unit: string;
    }[];
    day: { x: string, value: number, rate: number, unit: string; }[];
    year: { x: string, value: number, rate: number, unit: string; }[];
}

declare interface ResExhaustDeviceStatistic {
    statistic: {
        name: string;
        value: number;
        unit: string;
    }[];
    weeks: {
        x: string;
        online: number;
        alarm: number;
        unit: string;
    }[],
    days: {
        x: string;
        online: number;
    }[];
}