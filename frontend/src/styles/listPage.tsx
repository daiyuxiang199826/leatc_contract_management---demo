import type { CSSProperties } from 'react';

export const listContainerStyle: CSSProperties = {
  height: '100%',
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
};

export const tabsStyle: CSSProperties = {
  flexShrink: 0,
  marginBottom: 4,
};

export const toolbarStyle: CSSProperties = {
  flexShrink: 0,
  marginBottom: 4,
  display: 'flex',
  alignItems: 'center',
};

export const toolbarSpaceStyle: CSSProperties = {
  width: '100%',
  justifyContent: 'space-between',
};

export const filterAreaStyle: CSSProperties = {
  flexShrink: 0,
  marginBottom: 4,
  padding: '4px 12px 0',
  background: '#fafafa',
  borderRadius: 6,
  border: '1px solid #e8e8e8',
};

export const tableWrapperStyle: CSSProperties = {
  flex: 1,
  minHeight: 0,
  overflow: 'auto',
};

export const scrollbarTrackStyle: CSSProperties = {
  flexShrink: 0,
  overflowX: 'auto',
  overflowY: 'hidden',
  height: 10,
};

export const paginationStyle: CSSProperties = {
  flexShrink: 0,
  height: 32,
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  paddingTop: 4,
  borderTop: '1px solid #f0f0f0',
};

export const descriptionsStyle: CSSProperties = {
  marginTop: 8,
};

export const defaultTableProps = {
  size: 'small' as const,
  rowKey: 'id' as const,
  pagination: false as const,
};

export const defaultModalWidth = 1000;

// 页面模式页头样式
export const pageHeaderStyle: CSSProperties = {
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '8px 0',
  marginBottom: 8,
  borderBottom: '2px solid #e8e8e8',
};

// 页面模式内容区样式
export const pageContentStyle: CSSProperties = {
  flex: 1,
  minHeight: 0,
  overflow: 'auto',
  padding: '0 4px',
};

// 详情页 CSS Grid 布局样式（3列：label value label value label value）
export const detailGridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '120px 1fr 120px 1fr 120px 1fr',
  rowGap: 0,
  columnGap: 0,
};
