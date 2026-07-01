import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Tabs, Card, Popconfirm } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { usePerformanceIssueStore } from '@/stores/performanceIssueStore';
import { IssueDetail } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '@/styles/listPage';
import '@/styles/listPage.css';

export default function PerformanceIssueDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { message, modal } = App.useApp();
  const { currentIssue, listLoading, mutationLoading, fetchIssueDetail, removeIssue } = usePerformanceIssueStore();

  useEffect(() => {
    if (id) {
      fetchIssueDetail(id);
    }
  }, [id, fetchIssueDetail]);

  // 编辑
  const handleEdit = () => {
    if (currentIssue && currentIssue.status !== 'resolved' && currentIssue.status !== 'escalated') {
      navigate(`/contract/performance/issues/edit/${id}`);
    } else {
      message.warning('已解决或已升级的问题不可编辑');
    }
  };

  // 删除
  const handleDelete = () => {
    if (!currentIssue) return;
    if (currentIssue.status !== 'pending') {
      message.warning('只有待处理状态的问题可删除');
      return;
    }
    modal.confirm({
      title: '确认删除',
      content: '删除后无法恢复，确定要删除吗？',
      onOk: async () => {
        try {
          await removeIssue(currentIssue.id);
          message.success('删除成功');
          navigate('/contract/performance/issues');
        } catch {
          // Store 已设置 error
        }
      },
    });
  };

  // 加载中
  if (listLoading) return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  // 无数据
  if (!currentIssue) return <div style={{ padding: 24 }}>数据不存在</div>;

  const canEdit = currentIssue.status !== 'resolved' && currentIssue.status !== 'escalated';
  const canDelete = currentIssue.status === 'pending';

  // Tab 配置
  const tabItems = [
    {
      key: 'form',
      label: '问题详情',
      children: <IssueDetail data={currentIssue} />,
    },
  ];

  return (
    <div style={listContainerStyle}>
      {/* 页头 */}
      <div style={pageHeaderStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/performance/issues')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>问题记录详情</span>
          <span style={{ color: '#999', fontSize: 14 }}>{currentIssue.issueNo}</span>
        </div>
        <Space>
          {canEdit && (
            <Button icon={<EditOutlined />} onClick={handleEdit}>
              编辑
            </Button>
          )}
          {canDelete && (
            <Button danger icon={<DeleteOutlined />} onClick={handleDelete} loading={mutationLoading}>
              删除
            </Button>
          )}
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <Tabs defaultActiveKey="form" items={tabItems} />
      </div>
    </div>
  );
}