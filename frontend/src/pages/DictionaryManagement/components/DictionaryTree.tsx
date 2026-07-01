// 字典分类树组件

import { useEffect } from 'react';
import { Tree, Spin, Empty, Tag } from 'antd';
import type { TreeDataNode, TreeProps } from 'antd';
import { FolderOutlined, FileTextOutlined } from '@ant-design/icons';
import { useDictionaryStore } from '@/stores/dictionaryStore';
import type { DictionaryCategory } from '@/types';
import { DICTIONARY_TYPE_COLOR } from '../shared/constants';
import styles from './DictionaryTree.module.css';

// 将字典分类转换为树节点数据
function convertCategoriesToTreeData(categories: DictionaryCategory[]): TreeDataNode[] {
  return categories.map(category => ({
    key: category.id,
    title: (
      <div className={styles.treeNodeContent}>
        <span className={styles.treeNodeName}>{category.name}</span>
        <Tag color={DICTIONARY_TYPE_COLOR[category.type]} className={styles.treeNodeTypeTag}>
          {category.type === 'flat' ? '平铺' : '树形'}
        </Tag>
      </div>
    ),
    icon: category.type === 'tree' ? <FolderOutlined /> : <FileTextOutlined />,
    isLeaf: true,
  }));
}

export default function DictionaryTree() {
  const {
    categories,
    categoriesLoading,
    selectedCategoryId,
    fetchCategories,
    selectCategory,
  } = useDictionaryStore();

  // 初始化加载字典分类列表
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // 默认选中第一个分类
  useEffect(() => {
    if (categories.length > 0 && !selectedCategoryId) {
      selectCategory(categories[0].id);
    }
  }, [categories, selectedCategoryId, selectCategory]);

  // 树节点选择事件
  const handleSelect: TreeProps['onSelect'] = (selectedKeys) => {
    if (selectedKeys.length > 0) {
      const categoryId = selectedKeys[0] as string;
      selectCategory(categoryId);
    }
  };

  // 加载状态
  if (categoriesLoading) {
    return (
      <div className={styles.treePanel}>
        <div className={styles.treeTitle}>字典分类</div>
        <div className={styles.treeLoading}>
          <Spin />
        </div>
      </div>
    );
  }

  // 空状态
  if (categories.length === 0) {
    return (
      <div className={styles.treePanel}>
        <div className={styles.treeTitle}>字典分类</div>
        <div className={styles.treeEmpty}>
          <Empty description="暂无字典分类" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        </div>
      </div>
    );
  }

  // 树节点数据
  const treeData = convertCategoriesToTreeData(categories);

  return (
    <div className={styles.treePanel}>
      <div className={styles.treeTitle}>字典分类</div>
      <div className={styles.treeContent}>
        <Tree
          showIcon
          blockNode
          selectedKeys={selectedCategoryId ? [selectedCategoryId] : []}
          treeData={treeData}
          onSelect={handleSelect}
          className={styles.tree}
        />
      </div>
    </div>
  );
}