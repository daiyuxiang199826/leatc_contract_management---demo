// 数据字典管理主页面（树+表组合布局）

import { useRef, useState } from 'react';
import { Button } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { useTableHeight } from '@/hooks/useTableHeight';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import '@/styles/listPage.css';
import { DictionaryTree, DictionaryItemTable } from './components';

import type { CSSProperties } from 'react';

// 树+表组合布局样式
const treeContainerStyle: CSSProperties = {
  width: 260,
  minWidth: 260,
  height: '100%',
  borderRight: '1px solid #e8e8e8',
  overflow: 'auto',
  flexShrink: 0,
  transition: 'width 0.2s, min-width 0.2s, padding 0.2s',
};

const treeCollapsedStyle: CSSProperties = {
  width: 40,
  minWidth: 40,
  padding: '8px 4px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const collapseButtonStyle: CSSProperties = {
  marginBottom: 8,
};

const mainContainerStyle: CSSProperties = {
  display: 'flex',
  height: '100%',
  minHeight: 0,
};

const tableContainerStyle: CSSProperties = {
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
};

export default function DictionaryManagement() {
  // 左侧树折叠状态
  const [treeCollapsed, setTreeCollapsed] = useState(false);
  
  // 表格高度自适应（右侧表格区域）
  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  return (
    <div style={mainContainerStyle}>
      {/* 左侧字典分类树 */}
      <div style={treeCollapsed ? { ...treeContainerStyle, ...treeCollapsedStyle } : treeContainerStyle}>
        {/* 折叠按钮 */}
        <Button
          type="text"
          icon={treeCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setTreeCollapsed(!treeCollapsed)}
          style={collapseButtonStyle}
          title={treeCollapsed ? '展开字典分类' : '收起字典分类'}
        />
        {/* 树内容 */}
        {!treeCollapsed && (
          <DictionaryTree />
        )}
      </div>

      {/* 右侧表格区域 */}
      <div ref={containerRef} style={tableContainerStyle}>
        <DictionaryItemTable
          topRef={topRef}
          filterRef={filterRef}
          wrapperRef={wrapperRef}
          bottomRef={bottomRef}
          scrollbarTrackRef={scrollbarTrackRef}
          spacerRef={spacerRef}
        />
      </div>
    </div>
  );
}