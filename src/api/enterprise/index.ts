
const BASE_URL = '/mock/enterprise';

// 企业信息
export async function getEnterpriseInfo(): Promise<ResEnterpriseInfo[]> {
  try {
    const response = await fetch(`${BASE_URL}/info.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取企业数据失败: ${error}`);
  }
}

// 企业规模
export async function getEnterpriseScale(): Promise<ResEnterpriseScale[]> {
  try {
    const response = await fetch(`${BASE_URL}/scale.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  }
  catch (error) {
    throw new Error(`获取企业规模数据失败: ${error}`);
  }
}

// 企业纳税排名TOP5
export async function getEnterpriseTaxRankTop5(): Promise<ResEnterpriseTaxRanking[]> {
  try {
    const response = await fetch(`${BASE_URL}/tax-ranking.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取企业纳税排名数据失败: ${error}`);
  }
}

// 企业营收排名TOP5
export async function getEnterpriseRevenueRankTop5(): Promise<ResEnterpriseRevenueRanking[]> {
  try {
    const response = await fetch(`${BASE_URL}/revenue-ranking.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取企业营收排名数据失败: ${error}`);
  }
}

// 楼宇概况
export async function getBuildingInfo(): Promise<ResBuildingInfo> {
  try {
    const response = await fetch(`${BASE_URL}/building-info.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取楼宇概况数据失败: ${error}`);
  }
}

// 企业名录
export async function getEnterpriseList(): Promise<ResEnterpriseList[]> {
  try {
    const response = await fetch(`${BASE_URL}/enterprise-list.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取企业名录数据失败: ${error}`);
  }
}

// 就业分析
export async function getEmploymentAnalysis(): Promise<ResEmploymentAnalysis[]> {
  try {
    const response = await fetch(`${BASE_URL}/employment-analysis.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取就业分析数据失败: ${error}`);
  }
}

// 创新能力分析
export async function getInnovationAnalysis(): Promise<ResInnovationAnalysis[]> {
  try {
    const response = await fetch(`${BASE_URL}/innovation-analysis.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取创新能力分析数据失败: ${error}`);
  }
}

// 入驻企业信息
export async function getSettledInfo(): Promise<ResSettledInfo[]> {
  try {
    const response = await fetch(`${BASE_URL}/settled-info.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取入驻企业信息数据失败: ${error}`);
  }
}

// 租售信息
export async function getRentSaleInfo(): Promise<ResRentOrSale[]> {
  try {
    const response = await fetch(`${BASE_URL}/rent-sale.json`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`获取租售信息数据失败: ${error}`);
  }
}