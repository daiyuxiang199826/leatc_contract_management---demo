// 选择项目结构弹窗

import { useState, useEffect } from 'react';
import { Modal, Tree, Empty, Space } from 'antd';
import type { TreeDataNode, TreeProps } from 'antd';
import { defaultModalWidth } from '@/styles/listPage';
import { useProjectStore } from '@/stores/projectStore';
import type { ProjectStructure } from '@/types';

interface SelectStructureModalProps {
  open: boolean;
  onSelect: (structureId: string, structureName: string) => void;
  onCancel: () => void;
}

// 将项目结构转换为树节点数据
function convertToTreeData(structures: ProjectStructure[]): TreeDataNode[] {
  return structures.map(structure => ({
    key: structure.id,
    title: structure.name,
    children: structure.children ? convertToTreeData(structure.children) : undefined,
  }));
}

// 获取项目结构完整路径名称
function getStructureFullPath(
  structures: ProjectStructure[],
  targetId: string,
  parentPath = ''
): string | null {
  for (const structure of structures) {
    const currentPath = parentPath ? `${parentPath}/${structure.name}` : structure.name;
    if (structure.id === targetId) {
      return currentPath;
    }
    if (structure.children) {
      const found = getStructureFullPath(structure.children, targetId, currentPath);
      if (found) return found;
    }
  }
  return null;
}

export default function SelectStructureModal({ open, onSelect, onCancel }: SelectStructureModalProps) {
  const { structures, structuresLoading, fetchStructures } = useProjectStore();
  // 弹窗关闭时选中状态自动清空（通过 key 属性实现）
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  // 加载项目结构列表
  useEffect(() => {
    if (open) {
      fetchStructures();
    }
  }, [open, fetchStructures]);

  // 树节点数据
  const treeData = convertToTreeData(structures);

  // 选中节点
  const handleSelect: TreeProps['onSelect'] = (selectedKeys) => {
    if (selectedKeys.length > 0) {
      setSelectedKey(selectedKeys[0] as string);
    }
  };

  // 确定选择
  const handleOk = () => {
    if (selectedKey) {
      const fullPath = getStructureFullPath(structures, selectedKey);
      if (fullPath) {
        onSelect(selectedKey, fullPath);
      }
    }
    onCancel();
  };

  return (
    <Modal
      open={open}
      title="选择项目结构"
      width={defaultModalWidth}
      destroyOnHidden
      onCancel={onCancel}
      onOk={handleOk}
      okButtonProps={{ disabled: !selectedKey }}
      okText="确定"
      cancelText="取消"
    >
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        {structures.length > 0 ? (
          <Tree
            treeData={treeData}
            selectedKeys={selectedKey ? [selectedKey] : []}
            onSelect={handleSelect}
            defaultExpandAll
            showLine
            loading={structuresLoading}
            style={{ maxHeight: 400, overflow: 'auto' }}
          />
        ) : (
          <Empty description="暂无项目结构数据" />
        )}
      </Space>
    </Modal>
  );
}