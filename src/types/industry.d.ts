/*
 * @Author: linqibin
 * @Date: 2025-07-10 11:27:34
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-07 08:43:42
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
declare interface ResIndustryWorth {
    title: string;
    data: {
        name: string;
        value: number;
        unit: string;
    }[]
}

declare interface ResRevenueRatio {
    name: string;
    value: number;
    unit: string;
}

declare interface ResYearsRevenue {
    x: string;
    y: number;
    unit: string;
}

declare interface ResRevenueData {
    title: string;
    data: {
        name: string;
        value: number;
        unit: string;
    }[];
}

declare interface ResTaxData {
    title: string;
    data: {
        name: string;
        value: number;
        unit: string;
    }[];
}

declare interface ResAchievement {
    pictures: string[];
    videos: string[];
}

declare interface ResAchievementEvent {
    park: ResAchievement;
    enterprise: ResAchievement;
    operation: ResAchievement;
    events: ResAchievement;
}

declare interface ResScheme {
    id: number;
    name: string;
    url: string;
}

declare interface ResBrandBuilding {
    id: number;
    content: string;
    linkUrl: string;
}