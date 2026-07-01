// 项目结构树组件（左侧树）

import { useEffect, useMemo } from 'react';
import { Tree, Spin } from 'antd';
import type { TreeDataNode, TreeProps } from 'antd';
import { useProjectStore } from '@/stores/projectStore';
import type { ProjectStructure, Project } from '@/types';

interface ProjectStructureTreeProps {
  projects: Project[];
  selectedStructureId: string | null;
  onSelect: (structureId: string | null) => void;
}

// 获取所有节点的 key
function getAllKeys(structures: ProjectStructure[]): string[] {
  const keys: string[] = [];
  for (const structure of structures) {
    keys.push(structure.id);
    if (structure.children) {
      keys.push(...getAllKeys(structure.children));
    }
  }
  return keys;
}

// 将项目结构转换为树节点数据（包含项目数量统计）
function convertToTreeData(
  structures: ProjectStructure[],
  projects: Project[]
): TreeDataNode[] {
  return structures.map(structure => {
    // 统计该结构节点下的项目数量（不包括已关闭的项目）
    const projectCount = projects.filter(
      p => p.structureId === structure.id && p.projectStatus !== 'closed'
    ).length;

    return {
      key: structure.id,
      title: `${structure.name} (${projectCount})`,
      children: structure.children ? convertToTreeData(structure.children, projects) : undefined,
    };
  });
}

export default function ProjectStructureTree({
  projects,
  selectedStructureId,
  onSelect,
}: ProjectStructureTreeProps) {
  const { structures, structuresLoading, fetchStructures } = useProjectStore();
  
  // 使用 useMemo 计算展开的节点
  const expandedKeys = useMemo(() => {
    if (structures.length > 0) {
      return getAllKeys(structures);
    }
    return [];
  }, [structures]);

  // 加载项目结构列表
  useEffect(() => {
    fetchStructures();
  }, [fetchStructures]);

  // 树节点数据（添加"全部项目"根节点）
  const treeData: TreeDataNode[] = [
    {
      key: 'all',
      title: `全部项目 (${projects.filter(p => p.projectStatus !== 'closed').length})`,
      children: convertToTreeData(structures, projects),
    },
  ];

  // 选中节点
  const handleSelect: TreeProps['onSelect'] = (selectedKeys) => {
    if (selectedKeys.length > 0) {
      const key = selectedKeys[0] as string;
      if (key === 'all') {
        onSelect(null);
      } else {
        onSelect(key);
      }
    }
  };

  if (structuresLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <Spin />
      </div>
    );
  }

  if (structures.length === 0) {
    // 无项目结构配置时显示"全部项目"一级节点
    return (
      <Tree
        treeData={[
          {
            key: 'all',
            title: `全部项目 (${projects.filter(p => p.projectStatus !== 'closed').length})`,
          },
        ]}
        selectedKeys={selectedStructureId ? [selectedStructureId] : ['all']}
        onSelect={handleSelect}
        defaultExpandAll
        showLine
      />
    );
  }

  return (
    <Tree
      treeData={treeData}
      selectedKeys={selectedStructureId ? [selectedStructureId] : ['all']}
      expandedKeys={expandedKeys}
      onSelect={handleSelect}
      defaultExpandAll
      showLine
      style={{ fontSize: 13 }}
    />
  );
}