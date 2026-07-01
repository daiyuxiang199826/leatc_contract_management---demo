// 项目管理列表页（树+表组合布局）

import { useEffect, useCallback, useState, useRef } from 'react';
import { App, Button, Space, Table, Empty, Input, Tooltip } from 'antd';
import { PlusOutlined, DeleteOutlined, DownOutlined, UpOutlined, SearchOutlined, MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { useProjectStore } from '@/stores/projectStore';
import { useListPage } from '@/hooks/useListPage';
import { useTableHeight } from '@/hooks/useTableHeight';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import ListFilter from '@/components/ListFilter';
import {
  toolbarStyle,
  toolbarSpaceStyle,
  filterAreaStyle,
  tableWrapperStyle,
  paginationStyle,
  scrollbarTrackStyle,
  defaultTableProps,
} from '@/styles/listPage';
import '@/styles/listPage.css';
import { ProjectModal, ProjectDetailModal, ProjectStructureTree } from './components';
import { getColumns, filterConfig } from './shared';

import type { Project } from '@/types';
import type { CSSProperties } from 'react';

// 树+表组合布局样式
const treeContainerStyle: CSSProperties = {
  width: 260,
  minWidth: 260,
  height: '100%',
  borderRight: '1px solid #e8e8e8',
  padding: '8px 12px',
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

export default function ProjectManagement() {
  const { message, modal } = App.useApp();
  const {
    projects,
    listLoading,
    mutationLoading,
    fetchProjects,
    addProject,
    editProject,
    removeProject,
    closeProject,
  } = useProjectStore();

  // 详情弹窗状态
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [detailItem, setDetailItem] = useState<Project | null>(null);
  
  // 新建/编辑弹窗状态
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  const [currentItem, setCurrentItem] = useState<Project | null>(null);
  
  // 左侧树选中节点
  const [selectedStructureId, setSelectedStructureId] = useState<string | null>(null);
  
  // 左侧树折叠状态
  const [treeCollapsed, setTreeCollapsed] = useState(false);

  // 列表页通用状态
  const {
    current,
    pageSize,
    handlePageChange,
    filterExpanded,
    filterValues,
    filterFormRef,
    setFilterExpanded,
    handleFilter,
    handleReset,
    keyword,
    setKeyword,
    selectedRowKeys,
    setSelectedRowKeys,
    getFilteredData,
    getPaginatedData,
  } = useListPage<Project>({
    defaultPageSize: 20,
    onFilter: (item, filters, kw) => {
      // 关键字搜索
      if (kw) {
        const lowerKw = kw.toLowerCase();
        const matchName = item.projectName.toLowerCase().includes(lowerKw);
        const matchNo = item.projectNo.toLowerCase().includes(lowerKw);
        if (!matchName && !matchNo) return false;
      }

      // 项目业主筛选
      if (filters.projectOwnerId && item.projectOwnerId !== filters.projectOwnerId) return false;

      // 项目状态筛选
      if (filters.projectStatus && item.projectStatus !== filters.projectStatus) return false;

      return true;
    },
  });

  // 表格高度自适应（右侧表格区域）
  const { containerRef, topRef, filterRef, bottomRef, wrapperRef } = useTableHeight();
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useHorizontalScroll(wrapperRef, scrollbarTrackRef);

  // 初始化加载
  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // 根据左侧树过滤项目列表（排除已关闭的项目）
  const treeFilteredProjects = projects.filter(project => {
    // 排除已关闭的项目
    if (project.projectStatus === 'closed') return false;
    
    // 根据左侧树过滤
    if (selectedStructureId) {
      return project.structureId === selectedStructureId;
    }
    
    return true;
  });

  // 筛选后的数据
  const filteredData = getFilteredData(treeFilteredProjects);
  const paginatedData = getPaginatedData(filteredData);
  const hasFilter = keyword || Object.keys(filterValues).some(key => filterValues[key]);

  // 打开详情弹窗
  const handleView = useCallback((project: Project) => {
    setDetailItem(project);
    setDetailModalOpen(true);
  }, []);

  // 关闭详情弹窗
  const handleCloseDetailModal = useCallback(() => {
    setDetailModalOpen(false);
    setDetailItem(null);
  }, []);

  // 打开新建弹窗
  const handleCreate = useCallback(() => {
    setModalMode('create');
    setCurrentItem(null);
    setModalOpen(true);
  }, []);

  // 打开编辑弹窗
  const handleEdit = useCallback((project: Project) => {
    setModalMode('edit');
    setCurrentItem(project);
    setModalOpen(true);
  }, []);

  // 删除确认
  const handleDelete = useCallback((project: Project) => {
    modal.confirm({
      title: '确认删除',
      content: `确定要删除项目"${project.projectName}"吗？`,
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        try {
          await removeProject(project.id);
          message.success('删除成功');
        } catch {
          // Store 已设置 error
        }
      },
    });
  }, [modal, removeProject, message]);

  // 批量删除
  const handleBatchDelete = useCallback(async () => {
    for (const key of selectedRowKeys) {
      await removeProject(key as string);
    }
    message.success(`已删除 ${selectedRowKeys.length} 条`);
    setSelectedRowKeys([]);
  }, [selectedRowKeys, removeProject, message, setSelectedRowKeys]);

  // 关闭项目确认
  const handleCloseProject = useCallback((project: Project) => {
    modal.confirm({
      title: '确认关闭',
      content: `确定要关闭项目"${project.projectName}"吗？关闭后项目将不在列表中显示。`,
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        try {
          await closeProject(project.id);
          message.success('关闭成功');
        } catch {
          // Store 已设置 error
        }
      },
    });
  }, [modal, closeProject, message]);

  // 弹窗确定事件
  const handleModalOk = useCallback(async (values: Project) => {
    try {
      if (modalMode === 'create') {
        await addProject(values);
        message.success('创建成功');
      } else if (modalMode === 'edit' && currentItem) {
        await editProject(currentItem.id, values);
        message.success('编辑成功');
      }
      setModalOpen(false);
    } catch {
      // Store 已设置 error
    }
  }, [modalMode, currentItem, addProject, editProject, message]);

  // 关闭弹窗
  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  // 左侧树节点选择
  const handleTreeSelect = useCallback((structureId: string | null) => {
    setSelectedStructureId(structureId);
    handlePageChange(1, pageSize); // 重置分页
  }, [handlePageChange, pageSize]);

  // 列定义（根据项目状态调整操作按钮）
  const columns = getColumns({
    onView: handleView,
    onEdit: handleEdit,
    onDelete: (project: Project) => {
      // 已关联合同/预算/招标的项目不可删除，只能关闭
      if (project.id === 'proj-1' || project.id === 'proj-2') {
        handleCloseProject(project);
      } else {
        handleDelete(project);
      }
    },
  });

  return (
    <div style={mainContainerStyle}>
      {/* 左侧项目结构树 */}
      <div style={treeCollapsed ? { ...treeContainerStyle, ...treeCollapsedStyle } : treeContainerStyle}>
        {/* 折叠按钮 */}
        <Button
          type="text"
          icon={treeCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setTreeCollapsed(!treeCollapsed)}
          style={collapseButtonStyle}
          title={treeCollapsed ? '展开项目结构' : '收起项目结构'}
        />
        {/* 树内容 */}
        {!treeCollapsed && (
          <ProjectStructureTree
            projects={projects}
            selectedStructureId={selectedStructureId}
            onSelect={handleTreeSelect}
          />
        )}
      </div>

      {/* 右侧表格区域 */}
      <div ref={containerRef} style={tableContainerStyle}>
        {/* 顶部操作区 */}
        <div ref={topRef} style={toolbarStyle}>
          <Space style={toolbarSpaceStyle}>
            <Space>
              {/* 关键字搜索：项目名称、项目编号 */}
              <Tooltip title="关键字查询：项目名称、编号">
                <Input
                  placeholder="项目名称/编号"
                  prefix={<SearchOutlined />}
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  style={{ width: 200 }}
                  allowClear
                />
              </Tooltip>
              <Button type="primary" onClick={handleFilter}>筛选</Button>
              <Button onClick={handleReset}>重置</Button>
              {filterConfig.some(f => !f.fixed) && (
                <Button
                  type="link"
                  icon={filterExpanded ? <UpOutlined /> : <DownOutlined />}
                  onClick={() => setFilterExpanded(!filterExpanded)}
                >
                  {filterExpanded ? '收起筛选' : '展开筛选'}
                </Button>
              )}
            </Space>
            <Space>
              <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>新建</Button>
              <Button danger icon={<DeleteOutlined />} disabled={selectedRowKeys.length === 0} onClick={handleBatchDelete}>批量删除</Button>
            </Space>
          </Space>
        </div>

        {/* 筛选区 */}
        <div ref={filterRef} style={filterAreaStyle}>
          <ListFilter
            ref={filterFormRef}
            fields={filterConfig}
            expanded={filterExpanded}
          />
        </div>

        {/* 中部内容区 */}
        <div ref={wrapperRef} className="tableWrapper" style={tableWrapperStyle}>
          <Table
            {...defaultTableProps}
            rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
            columns={columns}
            dataSource={paginatedData}
            loading={listLoading}
            scroll={{ x: 'max-content' }}
            locale={{
              emptyText: hasFilter ? (
                <Empty description="未找到符合条件的项目" />
              ) : selectedStructureId ? (
                <Empty description="该项目结构下暂无项目" />
              ) : (
                <Empty description="暂无项目数据" />
              ),
            }}
          />
        </div>

        {/* 横向滚动条轨道 */}
        <div ref={scrollbarTrackRef} className="scrollbarTrack" style={scrollbarTrackStyle}>
          <div ref={spacerRef} style={{ height: 1 }} />
        </div>

        {/* 底部分页区 */}
        <div ref={bottomRef} style={paginationStyle}>
          <span style={{ marginRight: 8 }}>
            共 {filteredData.length} 条记录
          </span>
          <Button
            size="small"
            disabled={current === 1}
            onClick={() => handlePageChange(1, pageSize)}
          >
            首页
          </Button>
          <Button
            size="small"
            disabled={current === 1}
            onClick={() => handlePageChange(current - 1, pageSize)}
          >
            上一页
          </Button>
          <span style={{ marginLeft: 8 }}>
            第 {current} / {Math.ceil(filteredData.length / pageSize) || 1} 页
          </span>
          <Button
            size="small"
            disabled={current >= Math.ceil(filteredData.length / pageSize)}
            onClick={() => handlePageChange(current + 1, pageSize)}
          >
            下一页
          </Button>
          <Button
            size="small"
            disabled={current >= Math.ceil(filteredData.length / pageSize)}
            onClick={() => handlePageChange(Math.ceil(filteredData.length / pageSize), pageSize)}
          >
            末页
          </Button>
        </div>
      </div>

      {/* 新建/编辑弹窗 */}
      <ProjectModal
        open={modalOpen}
        mode={modalMode}
        item={currentItem}
        confirmLoading={mutationLoading}
        onOk={handleModalOk}
        onCancel={handleCloseModal}
      />

      {/* 详情弹窗 */}
      <ProjectDetailModal
        open={detailModalOpen}
        item={detailItem}
        onCancel={handleCloseDetailModal}
      />
    </div>
  );
}