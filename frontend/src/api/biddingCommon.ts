// 招标模块公共 Mock 数据和选项

// Mock 数据 - 项目列表（用于下拉选择）
export const mockProjects = [
  { id: '1', name: '智慧城市平台' },
  { id: '2', name: '数据中台建设' },
  { id: '3', name: '移动端UI改版' },
  { id: '4', name: '自动化测试框架' },
  { id: '5', name: '运维监控平台' },
  { id: '6', name: '客户管理系统' },
];

// 招标方式选项
export const BIDDING_METHOD_OPTIONS = [
  { label: '公开招标', value: '公开招标' },
  { label: '邀请招标', value: '邀请招标' },
  { label: '竞争性谈判', value: '竞争性谈判' },
  { label: '竞争性磋商', value: '竞争性磋商' },
  { label: '单一来源', value: '单一来源' },
];

// 采购类型选项
export const PROCUREMENT_TYPE_OPTIONS = [
  { label: '工程', value: '工程' },
  { label: '货物', value: '货物' },
  { label: '服务', value: '服务' },
];

// 资格条件类型选项
export const QUALIFICATION_TYPE_OPTIONS = [
  { label: '资质要求', value: '资质要求' },
  { label: '业绩要求', value: '业绩要求' },
  { label: '人员要求', value: '人员要求' },
  { label: '财务要求', value: '财务要求' },
  { label: '其他要求', value: '其他要求' },
];

// Mock 数据 - 招标文件列表（简化版，用于下拉选择）
export const mockBiddingDocuments = [
  { id: '1', documentNo: 'ZB-2024-001', documentName: '某工程建设项目招标文件', projectName: '某工程建设项目', hasDeposit: true, winnerId: '1', winnerName: '某建设集团有限公司' },
  { id: '2', documentNo: 'ZB-2024-002', documentName: '办公设备采购招标文件', projectName: '办公设备采购项目', hasDeposit: false, winnerId: '2', winnerName: '某工程股份有限公司' },
];

// 缴纳方式选项
export const PAYMENT_METHOD_OPTIONS = [
  { label: '现金', value: '现金' },
  { label: '保函', value: '保函' },
  { label: '现金+保函', value: '现金+保函' },
];

// 退还方式选项
export const REFUND_METHOD_OPTIONS = [
  { label: '银行转账', value: '银行转账' },
  { label: '现金', value: '现金' },
];

// Mock 数据 - 单位列表
export const mockUnits = [
  { id: '1', name: '某建设集团有限公司' },
  { id: '2', name: '某工程股份有限公司' },
  { id: '3', name: '某建筑工程公司' },
  { id: '4', name: '某市政工程公司' },
];

// 提交方式选项
export const SUBMIT_METHOD_OPTIONS = [
  { label: '现场提交', value: '现场提交' },
  { label: '邮寄', value: '邮寄' },
  { label: '电子提交', value: '电子提交' },
];

// 支付形式选项
export const PAYMENT_FORM_OPTIONS = [
  { label: '现金', value: '现金' },
  { label: '银行转账', value: '银行转账' },
  { label: '支票', value: '支票' },
];
