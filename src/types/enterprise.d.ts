/*
 * @Author: linqibin
 * @Date: 2025-07-09 17:04:17
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 16:06:21
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
declare interface ResEnterpriseInfo {
    name: string;
    value: number;
}

declare interface ResEnterpriseScale {
    name: string;
    value: number;
}

declare interface ResEnterpriseTaxRanking {
    name: string;
    value: string;
    unit: string;
}

declare interface ResEnterpriseRevenueRanking {
    name: string;
    value: string;
    unit: string;
}

declare interface ResBuildingInfo {
    statistics: { name: string, value: number, unit: string }[]
    buildingList: {
        buildingName: string;
        floorNum: number;
        enterpriseNum: number;
    }[];
}

declare interface ResEnterpriseList {
    id: number;
    enterpriseName: string;
    scale: string;
    position: string;
}

declare interface ResEmploymentAnalysis {
    name: string;
    value: number;
}

declare interface ResInnovationAnalysis {
    name: string;
    value: number;
    unit: string
}

declare interface ResSettledInfo {
    buildingName: string;
    enterpriseName: string;
    unitName: string;
    isProduction: string;
}

declare interface ResRentOrSale {
    buildingName: string;
    unitName: string;
    rentOrSale: string;
}