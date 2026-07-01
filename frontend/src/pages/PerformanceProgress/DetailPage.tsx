import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, Tabs, Card } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { usePerformanceProgressStore } from '@/stores/performanceProgressStore';
import { ProgressInfo, MilestoneTable } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '@/styles/listPage';
import '@/styles/listPage.css';

export default function PerformanceProgressDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentProgress, listLoading, fetchProgressDetail } = usePerformanceProgressStore();

  useEffect(() => {
    if (id) {
      fetchProgressDetail(id);
    }
  }, [id, fetchProgressDetail]);

  // 加载中
  if (listLoading) return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  // 无数据
  if (!currentProgress) return <div style={{ padding: 24 }}>数据不存在</div>;

  // Tab 配置
  const tabItems = [
    {
      key: 'form',
      label: '履约进度',
      children: (
        <>
          <ProgressInfo data={currentProgress} />
          <Card title="里程碑节点" size="small" style={{ marginBottom: 12 }}>
            <MilestoneTable
              value={currentProgress.milestones}
              readonly={true}
            />
          </Card>
        </>
      ),
    },
  ];

  return (
    <div style={listContainerStyle}>
      {/* 页头 */}
      <div style={pageHeaderStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/performance/progress')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>履约进度详情</span>
        </div>
        <Space>
          <Button type="primary" onClick={() => navigate(`/contract/performance/progress/update/${id}`)}>
            更新进度
          </Button>
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <Tabs defaultActiveKey="form" items={tabItems} />
      </div>
    </div>
  );
}