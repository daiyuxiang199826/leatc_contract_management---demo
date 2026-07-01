import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Tabs, Card } from 'antd';
import { ArrowLeftOutlined, SaveOutlined } from '@ant-design/icons';
import type { Milestone } from '@/types';
import { usePerformanceProgressStore } from '@/stores/performanceProgressStore';
import { ProgressInfo, MilestoneTable } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '@/styles/listPage';
import '@/styles/listPage.css';

export default function PerformanceProgressUpdatePage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { message } = App.useApp();
  const { currentProgress, listLoading, mutationLoading, fetchProgressDetail, updateMilestoneNode, addMilestoneNode, deleteMilestoneNode } = usePerformanceProgressStore();

  // 本地编辑状态
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProgressDetail(id);
    }
  }, [id, fetchProgressDetail]);

  // 当详情加载完成后，初始化本地编辑状态
  useEffect(() => {
    if (currentProgress) {
      setMilestones(currentProgress.milestones);
      setHasChanges(false);
    }
  }, [currentProgress]);

  // 检测是否有变更
  useEffect(() => {
    if (currentProgress) {
      const original = JSON.stringify(currentProgress.milestones);
      const current = JSON.stringify(milestones);
      setHasChanges(original !== current);
    }
  }, [milestones, currentProgress]);

  // 保存变更
  const handleSave = async () => {
    if (!currentProgress) return;

    // 校验权重之和
    const totalWeight = milestones.reduce((sum, m) => sum + m.weight, 0);
    if (milestones.length > 0 && totalWeight !== 100) {
      message.warning('权重之和必须为100%');
      return;
    }

    try {
      // 找出新增的里程碑
      const originalIds = currentProgress.milestones.map(m => m.id);
      const newMilestones = milestones.filter(m => !originalIds.includes(m.id));
      // 找出删除的里程碑
      const deletedIds = originalIds.filter(id => !milestones.find(m => m.id === id));
      // 找出更新的里程碑
      const updatedMilestones = milestones.filter(m => {
        const original = currentProgress.milestones.find(o => o.id === m.id);
        if (!original) return false;
        return JSON.stringify(original) !== JSON.stringify(m);
      });

      // 执行删除
      for (const milestoneId of deletedIds) {
        await deleteMilestoneNode(currentProgress.id, milestoneId);
      }

      // 执行新增
      for (const milestone of newMilestones) {
        await addMilestoneNode(currentProgress.id, {
          name: milestone.name,
          planDate: milestone.planDate,
          actualDate: milestone.actualDate,
          weight: milestone.weight,
          status: milestone.status,
          completionRemark: milestone.completionRemark,
        });
      }

      // 执行更新
      for (const milestone of updatedMilestones) {
        await updateMilestoneNode(currentProgress.id, milestone.id, {
          name: milestone.name,
          planDate: milestone.planDate,
          actualDate: milestone.actualDate,
          weight: milestone.weight,
          completionRemark: milestone.completionRemark,
        });
      }

      message.success('保存成功');
      setHasChanges(false);
      // 重新获取详情
      fetchProgressDetail(id!);
    } catch {
      // 错误已在Store中处理
    }
  };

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
          <Card title="里程碑节点管理" size="small" style={{ marginBottom: 12 }}>
            <MilestoneTable
              value={milestones}
              onChange={setMilestones}
              readonly={false}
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
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(`/contract/performance/progress/detail/${id}`)}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>更新履约进度</span>
        </div>
        <Space>
          {hasChanges && (
            <Button type="primary" icon={<SaveOutlined />} loading={mutationLoading} onClick={handleSave}>
              保存变更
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