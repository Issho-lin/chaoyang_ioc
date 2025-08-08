/*
 * @Author: linqibin
 * @Date: 2025-08-04 14:23:00
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 11:31:12
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
const fileMap = {
  项目概况: {
    inputPath: "/public/data/园区概览/项目概况.xlsx",
    outputPath: "/public/mock/park/overview.json",
    script: 'object'
  },
  园区规划: {
    inputPath: "/public/data/园区概览/园区规划.xlsx",
    outputPath: "/public/mock/park/planning.json",
    script: 'key_value'
  },
  园区优势: {
    inputPath: "/public/data/园区概览/园区优势.xlsx",
    outputPath: "/public/mock/park/strength.json",
    script: 'object'
  },
  产业定位: {
    inputPath: "/public/data/园区概览/产业定位.xlsx",
    outputPath: "/public/mock/park/industry-orientation.json",
    sheetMap: {
      产业定位: "statistics",
      就业人数: "employmentCount",
      GDP: "gdp",
      就业密度: "employmentDensity",
      GDP占比: "gdpRatio",
      市场占有率: "marketOccupancy",
    },
    script: 'key_value'
  },
  园区营收: {
    inputPath: "/public/data/园区概览/园区营收.xlsx",
    outputPath: "/public/mock/park/revenue.json",
    script: 'key_value'
  },
  楼宇类型: {
    inputPath: "/public/data/园区概览/楼宇类型.xlsx",
    outputPath: "/public/mock/park/building-type.json",
    script: 'key_value'
  },
  企业类型分布: {
    inputPath: "/public/data/园区概览/企业类型分布.xlsx",
    outputPath: "/public/mock/park/enterprise-type.json",
    script: 'key_value'
  },
  房源分布: {
    inputPath: "/public/data/园区概览/房源分布.xlsx",
    outputPath: "/public/mock/park/house-type.json",
    script: 'key_value'
  },
  房源状态分布: {
    inputPath: "/public/data/园区概览/房源状态分布.xlsx",
    outputPath: "/public/mock/park/house-status.json",
    script: 'key_value'
  },
  产业类型: {
    inputPath: "/public/data/园区概览/产业类型.xlsx",
    outputPath: "/public/mock/park/industry-type.json",
    script: 'key_value'
  },
  行业增长趋势: {
    inputPath: "/public/data/园区概览/行业增长趋势.xlsx",
    outputPath: "/public/mock/park/industry-tendency.json",
    script: 'key_value'
  },
  设备统计: {
    inputPath: "/public/data/园区概览/设备统计.xlsx",
    outputPath: "/public/mock/park/device-statistic.json",
    sheetMap: {
      统计: "statistics",
      图表: "chart",
    },
    script: 'key_value'
  },
  告警详情: {
    inputPath: "/public/data/园区概览/告警详情.xlsx",
    outputPath: "/public/mock/park/alarm-detail.json",
    sheetMap: {
      告警统计: "statistics",
      告警类型: "alarmType",
    },
    script: 'key_value'
  },
  联系方式: {
    inputPath: "/public/data/园区概览/联系方式.xlsx",
    outputPath: "/public/mock/park/contact.json",
    script: 'key_value'
  },
  园区资讯: {
    inputPath: "/public/data/园区概览/园区资讯.xlsx",
    outputPath: "/public/mock/park/information.json",
    script: 'key_value'
  },
  园区政策: {
    inputPath: "/public/data/园区概览/园区政策.xlsx",
    outputPath: "/public/mock/park/policy.json",
    script: 'key_value'
  },
    入驻流程: {
    inputPath: "/public/data/园区概览/入驻流程.xlsx",
    outputPath: "/public/mock/park/settled-process.json",
    script: 'key_value'
  },

  企业信息: {
    inputPath: "/public/data/企业信息/企业信息.xlsx",
    outputPath: "/public/mock/enterprise/info.json",
    script: 'key_value'
  },
  企业规模分布: {
    inputPath: "/public/data/企业信息/企业规模分布.xlsx",
    outputPath: "/public/mock/enterprise/scale.json",
    script: 'key_value'
  },
  企业纳税排名Top5: {
    inputPath: "/public/data/企业信息/企业纳税排名Top5.xlsx",
    outputPath: "/public/mock/enterprise/tax-ranking.json",
    script: 'key_value'
  },
  企业营收排名Top5: {
    inputPath: "/public/data/企业信息/企业营收排名Top5.xlsx",
    outputPath: "/public/mock/enterprise/revenue-ranking.json",
    script: 'key_value'
  },
  楼宇概况: {
    inputPath: "/public/data/企业信息/楼宇概况.xlsx",
    outputPath: "/public/mock/enterprise/building-info.json",
    sheetMap: {
      楼宇统计: "statistics",
      楼宇概况: "buildingList",
    },
    script: 'key_value'
  },
  企业名录: {
    inputPath: "/public/data/企业信息/企业名录.xlsx",
    outputPath: "/public/mock/enterprise/enterprise-list.json",
    script: 'key_value'
  },
  就业分析: {
    inputPath: "/public/data/企业信息/就业分析.xlsx",
    outputPath: "/public/mock/enterprise/employment-analysis.json",
    script: 'key_value'
  },
  创新能力分析: {
    inputPath: "/public/data/企业信息/创新能力分析.xlsx",
    outputPath: "/public/mock/enterprise/innovation-analysis.json",
    script: 'key_value'
  },
  入驻企业信息: {
    inputPath: "/public/data/企业信息/入驻企业信息.xlsx",
    outputPath: "/public/mock/enterprise/settled-info.json",
    script: 'key_value'
  },
  租售信息: {
    inputPath: "/public/data/企业信息/租售信息.xlsx",
    outputPath: "/public/mock/enterprise/rent-sale.json",
    script: 'key_value'
  },

  产业价值: {
    inputPath: "/public/data/产业经济/产业价值.xlsx",
    outputPath: "/public/mock/industry/industry-worth.json",
    script: 'title_data_list'
  },
  园区营收统计: {
    inputPath: "/public/data/产业经济/园区营收统计.xlsx",
    outputPath: "/public/mock/industry/park-revenue.json",
    script: 'key_value'
  },
  营收占比: {
    inputPath: "/public/data/产业经济/营收占比.xlsx",
    outputPath: "/public/mock/industry/revenue-ratio.json",
    script: 'key_value'
  },
  近三年园区营收: {
    inputPath: "/public/data/产业经济/近三年园区营收.xlsx",
    outputPath: "/public/mock/industry/years-revenue.json",
    script: 'key_value'
  },
  营收数据: {
    inputPath: "/public/data/产业经济/营收数据.xlsx",
    outputPath: "/public/mock/industry/revenue-data.json",
    script: 'title_data_list',
  },
  税收数据: {
    inputPath: "/public/data/产业经济/税收数据.xlsx",
    outputPath: "/public/mock/industry/tax-data.json",
    script: 'title_data_list'
  },
  成果及事件: {
    inputPath: "/public/data/产业经济/成果及事件.xlsx",
    outputPath: "/public/mock/industry/achievement-event.json",
    sheetMap: {
      园区成果: "park",
      企业成果: "enterprise",
      运营成果: 'operation',
      年度事件: 'events'
    },
    script: 'key_list'
  },
  明星方案: {
    inputPath: "/public/data/产业经济/明星方案.xlsx",
    outputPath: "/public/mock/industry/scheme.json",
    script: 'key_value'
  },
  品牌建设: {
    inputPath: "/public/data/产业经济/品牌建设.xlsx",
    outputPath: "/public/mock/industry/brand-building.json",
    script: 'key_value'
  },


  设备总览: {
    inputPath: "/public/data/设备统计/设备总览.xlsx",
    outputPath: "/public/mock/equipment/device-overview.json",
    script: 'key_value'
  },
  设备类型: {
    inputPath: "/public/data/设备统计/设备类型.xlsx",
    outputPath: "/public/mock/equipment/device-type.json",
    script: 'key_value'
  },
  实时在线: {
    inputPath: "/public/data/设备统计/实时在线.xlsx",
    outputPath: "/public/mock/equipment/realtime-online.json",
    script: 'key_value'
  },
  新增设备趋势: {
    inputPath: "/public/data/设备统计/新增设备趋势.xlsx",
    outputPath: "/public/mock/equipment/device-trend.json",
    script: 'key_value'
  },
  "7天运营情况": {
    inputPath: "/public/data/设备统计/7天运营情况.xlsx",
    outputPath: "/public/mock/equipment/week-operation.json",
    script: 'key_value'
  },
  告警类型: {
    inputPath: "/public/data/设备统计/告警类型.xlsx",
    outputPath: "/public/mock/equipment/alarm-type.json",
    sheetMap: {
      日: "day",
      月: "month",
      年: "year",
    },
    script: 'key_value'
  },
  告警总数: {
    inputPath: "/public/data/设备统计/告警总数.xlsx",
    outputPath: "/public/mock/equipment/alarm-count.json",
    sheetMap: {
      日: "day",
      月: "month",
      年: "year",
    },
    script: 'key_value'
  },
  新增告警趋势: {
    inputPath: "/public/data/设备统计/新增告警趋势.xlsx",
    outputPath: "/public/mock/equipment/alarm-trend.json",
    script: 'key_value'
  },
  当日告警详情: {
    inputPath: "/public/data/设备统计/当日告警详情.xlsx",
    outputPath: "/public/mock/equipment/alarm-detail.json",
    sheetMap: {
      告警统计: "statistic",
      告警列表: "list",
    },
    script: 'key_value'
  },
  重点设备监控: {
    inputPath: "/public/data/设备统计/重点设备监控.xlsx",
    outputPath: "/public/mock/equipment/focus-device-status.json",
    script: 'key_value'
  },
  工单总览: {
    inputPath: "/public/data/设备统计/工单总览.xlsx",
    outputPath: "/public/mock/equipment/work-order-overview.json",
    sheetMap: {
      工单统计: "statistic",
      工单列表: "list",
    },
    script: 'key_value'
  },
  工单情况统计: {
    inputPath: "/public/data/设备统计/工单情况统计.xlsx",
    outputPath: "/public/mock/equipment/work-order-statistic.json",
    sheetMap: {
      日: "day",
      月: "month",
      年: "year",
    },
    script: 'key_value'
  },

  能源数据: {
    inputPath: "/public/data/能源低碳/能源数据.xlsx",
    outputPath: "/public/mock/energy/energy-data.json",
    script: "title_data_list",
  },
  用电量: {
    inputPath: "/public/data/能源低碳/用电量.xlsx",
    outputPath: "/public/mock/energy/electricity-usage.json",
    script: "title_data",
  },
  用水量: {
    inputPath: "/public/data/能源低碳/用水量.xlsx",
    outputPath: "/public/mock/energy/water-usage.json",
    script: "title_data",
  },
  用电分析: {
    inputPath: "/public/data/能源低碳/用电分析.xlsx",
    outputPath: "/public/mock/energy/electricity-analyse.json",
    sheetMap: {
      月: "month",
      年: "year",
    },
    script: 'key_value'
  },
  用水分析: {
    inputPath: "/public/data/能源低碳/用水分析.xlsx",
    outputPath: "/public/mock/energy/water-analyse.json",
    sheetMap: {
      月: "month",
      年: "year",
    },
    script: 'key_value'
  },
  用电设备统计: {
    inputPath: "/public/data/能源低碳/用电设备统计.xlsx",
    outputPath: "/public/mock/energy/electricity-statistic.json",
    script: "multi_chart",
  },
  用水设备统计: {
    inputPath: "/public/data/能源低碳/用水设备统计.xlsx",
    outputPath: "/public/mock/energy/water-statistic.json",
    script: "multi_chart",
  },
  重点能耗设备统计: {
    inputPath: "/public/data/能源低碳/重点能耗设备统计.xlsx",
    outputPath: "/public/mock/energy/focus-device-statistic.json",
    script: 'key_value'
  },
  排污统计: {
    inputPath: "/public/data/能源低碳/排污统计.xlsx",
    outputPath: "/public/mock/energy/exhaust-statistic.json",
    sheetMap: {
      统计: "statistic",
      日: "day",
      年: "year",
    },
    script: 'key_value'
  },
  排污设施统计: {
    inputPath: "/public/data/能源低碳/排污设施统计.xlsx",
    outputPath: "/public/mock/energy/exhaust-device-statistic.json",
    sheetMap: {
      统计: "statistic",
      "7天运营情况": "weeks",
      实时在线: "days",
    },
    script: 'key_value'
  },
};

export default fileMap;
