// 项目管理 API（Mock 实现）

import type {
  ApiResponse,
  Project,
  ProjectStructure,
  CooperationUnit,
} from '@/types';

// Mock 延迟函数
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock 项目结构数据（从数据字典"项目结构"分类获取）
const mockProjectStructures: ProjectStructure[] = [
  {
    id: 'item-10-1',
    name: '一级项目',
    parentId: undefined,
    sortOrder: 1,
    children: [
      {
        id: 'item-10-2',
        name: '二级项目A',
        parentId: 'item-10-1',
        sortOrder: 1,
        children: [
          { id: 'item-10-4', name: '三级项目A1', parentId: 'item-10-2', sortOrder: 1 },
          { id: 'item-10-5', name: '三级项目A2', parentId: 'item-10-2', sortOrder: 2 },
        ],
      },
      {
        id: 'item-10-3',
        name: '二级项目B',
        parentId: 'item-10-1',
        sortOrder: 2,
        children: [
          { id: 'item-10-6', name: '三级项目B1', parentId: 'item-10-3', sortOrder: 1 },
        ],
      },
    ],
  },
];

// Mock 项目数据
const mockProjects: Project[] = [
  {
    id: 'proj-1',
    projectNo: 'XM-2026-001',
    projectName: '智慧城市平台建设项目',
    projectStatus: 'normal',
    projectOwnerId: 'unit-1',
    projectOwnerName: '北京建筑工程有限公司',
    structureId: 'item-10-2',
    structureName: '一级项目/二级项目A',
    description: '基于物联网的城市综合管理平台开发，包含数据采集、分析、展示等核心功能模块。',
    images: ['image1.jpg', 'image2.jpg'],
    attachments: ['attachment1.pdf'],
    remark: '重点项目，需重点关注进度和质量。',
    createdBy: 'admin',
    createdAt: '2026-01-15 10:30:00',
    updatedAt: '2026-01-15 10:30:00',
  },
  {
    id: 'proj-2',
    projectNo: 'XM-2026-002',
    projectName: '数据中台建设项目',
    projectStatus: 'normal',
    projectOwnerId: 'unit-2',
    projectOwnerName: '上海设计研究院',
    structureId: 'item-10-4',
    structureName: '一级项目/二级项目A/三级项目A1',
    description: '企业级数据中台架构设计与实施，实现数据统一管理和共享。',
    images: [],
    attachments: ['design_doc.pdf'],
    remark: '',
    createdBy: 'admin',
    createdAt: '2026-02-20 14:20:00',
    updatedAt: '2026-02-20 14:20:00',
  },
  {
    id: 'proj-3',
    projectNo: 'XM-2026-003',
    projectName: '移动端UI改版项目',
    projectStatus: 'normal',
    projectOwnerId: 'unit-4',
    projectOwnerName: '深圳科技开发公司',
    structureId: 'item-10-3',
    structureName: '一级项目/二级项目B',
    description: '移动应用界面全面升级改版，提升用户体验。',
    images: ['ui_design.png'],
    attachments: [],
    remark: '需与产品团队密切配合。',
    createdBy: 'admin',
    createdAt: '2026-03-10 09:15:00',
    updatedAt: '2026-03-10 09:15:00',
  },
  {
    id: 'proj-4',
    projectNo: 'XM-2026-004',
    projectName: '自动化测试框架项目',
    projectStatus: 'closed',
    projectOwnerId: 'unit-5',
    projectOwnerName: '杭州咨询服务中心',
    structureId: undefined,
    structureName: undefined,
    description: '搭建端到端自动化测试体系，提高测试效率。',
    images: [],
    attachments: ['test_plan.docx'],
    remark: '项目已关闭，不再继续。',
    createdBy: 'admin',
    createdAt: '2026-04-05 16:45:00',
    updatedAt: '2026-05-20 10:00:00',
  },
  {
    id: 'proj-5',
    projectNo: 'XM-2026-005',
    projectName: '运维监控平台项目',
    projectStatus: 'normal',
    projectOwnerId: 'unit-1',
    projectOwnerName: '北京建筑工程有限公司',
    structureId: 'item-10-5',
    structureName: '一级项目/二级项目A/三级项目A2',
    description: '全链路运维监控与告警平台建设。',
    images: ['monitor_arch.png', 'dashboard.png'],
    attachments: ['architecture.pdf', 'requirements.docx'],
    remark: '',
    createdBy: 'admin',
    createdAt: '2026-05-12 11:30:00',
    updatedAt: '2026-05-12 11:30:00',
  },
];

// Mock 合作单位数据（用于选择单位弹窗）
const mockUnits: CooperationUnit[] = [
  {
    id: 'unit-1',
    unitNo: 'DW-2026-001',
    unitName: '北京建筑工程有限公司',
    unitType: '供应商',
    status: 'enabled',
    billingInfos: [],
    bankAccounts: [],
    createdBy: 'admin',
    createdAt: '2026-01-15 10:30:00',
    updatedAt: '2026-01-15 10:30:00',
  },
  {
    id: 'unit-2',
    unitNo: 'DW-2026-002',
    unitName: '上海设计研究院',
    unitType: '客户',
    status: 'enabled',
    billingInfos: [],
    bankAccounts: [],
    createdBy: 'admin',
    createdAt: '2026-02-20 14:20:00',
    updatedAt: '2026-02-20 14:20:00',
  },
  {
    id: 'unit-4',
    unitNo: 'DW-2026-004',
    unitName: '深圳科技开发公司',
    unitType: '其他',
    status: 'enabled',
    billingInfos: [],
    bankAccounts: [],
    createdBy: 'admin',
    createdAt: '2026-04-05 16:45:00',
    updatedAt: '2026-04-05 16:45:00',
  },
  {
    id: 'unit-5',
    unitNo: 'DW-2026-005',
    unitName: '杭州咨询服务中心',
    unitType: '客户',
    status: 'enabled',
    billingInfos: [],
    bankAccounts: [],
    createdBy: 'admin',
    createdAt: '2026-05-12 11:30:00',
    updatedAt: '2026-05-12 11:30:00',
  },
];

// 获取项目列表
export async function getProjectList(): Promise<ApiResponse<Project[]>> {
  await delay(500);
  return {
    success: true,
    data: mockProjects.sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  };
}

// 获取项目详情
export async function getProjectDetail(id: string): Promise<ApiResponse<Project>> {
  await delay(500);
  const project = mockProjects.find(p => p.id === id);
  if (!project) {
    return {
      success: false,
      data: null as unknown as Project,
      message: '项目不存在',
    };
  }
  
  return {
    success: true,
    data: project,
  };
}

// 校验项目名称唯一性
export async function checkProjectNameUnique(projectName: string, excludeId?: string): Promise<ApiResponse<boolean>> {
  await delay(300);
  const exists = mockProjects.some(p => p.projectName === projectName && p.id !== excludeId);
  
  return {
    success: true,
    data: !exists, // 返回是否唯一
  };
}

// 生成项目编号
function generateProjectNo(): string {
  const maxNo = mockProjects.reduce((max, p) => {
    const noNum = parseInt(p.projectNo.split('-')[2], 10);
    return noNum > max ? noNum : max;
  }, 0);
  return `XM-2026-${String(maxNo + 1).padStart(3, '0')}`;
}

// 创建项目
export async function createProject(data: Omit<Project, 'id' | 'projectNo' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Project>> {
  await delay(500);
  
  // 校验项目名称唯一性
  const nameExists = mockProjects.some(p => p.projectName === data.projectName);
  if (nameExists) {
    return {
      success: false,
      data: null as unknown as Project,
      message: '项目名称已存在',
    };
  }
  
  const newProject: Project = {
    ...data,
    id: `proj-${Date.now()}`,
    projectNo: generateProjectNo(),
    createdAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
    updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };
  
  mockProjects.unshift(newProject);
  
  return {
    success: true,
    data: newProject,
  };
}

// 更新项目
export async function updateProject(id: string, data: Partial<Project>): Promise<ApiResponse<Project>> {
  await delay(500);
  
  const index = mockProjects.findIndex(p => p.id === id);
  if (index === -1) {
    return {
      success: false,
      data: null as unknown as Project,
      message: '项目不存在',
    };
  }
  
  // 校验项目名称唯一性（排除自身）
  if (data.projectName && data.projectName !== mockProjects[index].projectName) {
    const nameExists = mockProjects.some(p => p.projectName === data.projectName && p.id !== id);
    if (nameExists) {
      return {
        success: false,
        data: null as unknown as Project,
        message: '项目名称已存在',
      };
    }
  }
  
  mockProjects[index] = {
    ...mockProjects[index],
    ...data,
    updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };
  
  return {
    success: true,
    data: mockProjects[index],
  };
}

// 删除项目
export async function deleteProject(id: string): Promise<ApiResponse<void>> {
  await delay(500);
  
  const index = mockProjects.findIndex(p => p.id === id);
  if (index === -1) {
    return {
      success: false,
      data: undefined,
      message: '项目不存在',
    };
  }
  
  // 模拟引用检查（已关联合同/预算/招标的项目不可删除）
  const referencedProjects = ['proj-1', 'proj-2'];
  if (referencedProjects.includes(id)) {
    return {
      success: false,
      data: undefined,
      message: '该项目已关联合同/预算/招标，不可删除，只能关闭',
    };
  }
  
  mockProjects.splice(index, 1);
  
  return {
    success: true,
    data: undefined,
  };
}

// 关闭项目
export async function closeProject(id: string): Promise<ApiResponse<Project>> {
  await delay(500);
  
  const index = mockProjects.findIndex(p => p.id === id);
  if (index === -1) {
    return {
      success: false,
      data: null as unknown as Project,
      message: '项目不存在',
    };
  }
  
  mockProjects[index].projectStatus = 'closed';
  mockProjects[index].updatedAt = new Date().toISOString().slice(0, 19).replace('T', ' ');
  
  return {
    success: true,
    data: mockProjects[index],
  };
}

// 获取项目结构列表（从数据字典获取）
export async function getProjectStructureList(): Promise<ApiResponse<ProjectStructure[]>> {
  await delay(500);
  return {
    success: true,
    data: mockProjectStructures,
  };
}

// 获取合作单位列表（用于选择单位弹窗）
export async function getUnitListForSelect(): Promise<ApiResponse<CooperationUnit[]>> {
  await delay(500);
  // 只返回启用状态的单位
  const enabledUnits = mockUnits.filter(u => u.status === 'enabled');
  return {
    success: true,
    data: enabledUnits,
  };
}