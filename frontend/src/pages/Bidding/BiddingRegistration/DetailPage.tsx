import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Tabs, Card } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useBiddingRegistrationStore } from '../../../stores/biddingRegistrationStore';
import { RegistrationDetail } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '../../../styles/listPage';
import '../../../styles/listPage.css';
import { ProcessDiagram, FlowComments, OperationLog } from '@/components/process';
import { fetchProcessData } from '@/mock';
import type { ProcessNode, ProcessRecord, FlowComment } from '@/types';

export default function RegistrationDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentRegistration, listLoading, mutationLoading, detailLoading, fetchRegistrationById, removeRegistration, submitRegistration, approveRegistration, rejectRegistration, withdrawRegistration } = useBiddingRegistrationStore();
  const { message, modal } = App.useApp();

  const [processNodes, setProcessNodes] = useState<ProcessNode[]>([]);
  const [processRecords, setProcessRecords] = useState<ProcessRecord[]>([]);
  const [flowComments, setFlowComments] = useState<FlowComment[]>([]);
  const [processLoading, setProcessLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchRegistrationById(id);
    }
  }, [id, fetchRegistrationById]);

  useEffect(() => {
    if (currentRegistration) {
      setProcessLoading(true);
      fetchProcessData(currentRegistration.status).then((data) => {
        setProcessNodes(data.nodes);
        setProcessRecords(data.records);
        setFlowComments(data.comments);
        setProcessLoading(false);
      });
    }
  }, [currentRegistration]);

  const handleDelete = () => {
    modal.confirm({
      title: '确认删除',
      content: '删除后无法恢复，确定要删除吗？',
      onOk: async () => {
        try {
          await removeRegistration(id!);
          message.success('删除成功');
          navigate('/contract/bidding/registration');
        } catch {
          // Store 已设置 error
        }
      },
    });
  };

  const handleSubmit = async () => {
    try {
      await submitRegistration(id!);
      message.success('提交审批成功');
    } catch {
      // Store 已设置 error
    }
  };

  const handleApprove = async () => {
    modal.confirm({
      title: '确认审批通过',
      content: '确定要审批通过该报名管理吗？',
      onOk: async () => {
        try {
          await approveRegistration(id!);
          message.success('审批通过成功');
        } catch {
          // Store 已设置 error
        }
      },
    });
  };

  const handleReject = async () => {
    modal.confirm({
      title: '确认驳回',
      content: '确定要驳回该报名管理吗？',
      onOk: async () => {
        try {
          await rejectRegistration(id!);
          message.success('驳回成功');
        } catch {
          // Store 已设置 error
        }
      },
    });
  };

  const handleWithdraw = async () => {
    try {
      await withdrawRegistration(id!);
      message.success('撤回成功');
    } catch {
      // Store 已设置 error
    }
  };

  // 加载中
  if (listLoading || detailLoading || processLoading) return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  // 无数据
  if (!currentRegistration) return <div style={{ padding: 24 }}>数据不存在</div>;

  const canEdit = currentRegistration.status === 'draft' || currentRegistration.status === 'rejected';
  const canDelete = currentRegistration.status === 'draft';
  const canSubmit = currentRegistration.status === 'draft';
  const canApprove = currentRegistration.status === 'pending';
  const canReject = currentRegistration.status === 'pending';
  const canWithdraw = currentRegistration.status === 'pending';

  // Tab 配置
  const tabItems = [
    {
      key: 'form',
      label: '流程表单',
      children: (
        <>
          <RegistrationDetail data={currentRegistration} />
          <Card title="流转意见" size="small" style={{ marginBottom: 12 }}>
            <FlowComments comments={flowComments} />
          </Card>
        </>
      ),
    },
    {
      key: 'diagram',
      label: '流程图',
      children: <ProcessDiagram nodes={processNodes} />,
    },
    {
      key: 'log',
      label: '操作记录',
      children: <OperationLog records={processRecords} />,
    },
  ];

  return (
    <div style={listContainerStyle}>
      {/* 页头 */}
      <div style={pageHeaderStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/bidding/registration')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>报名管理详情</span>
        </div>
        <Space>
          {canEdit && (
            <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/contract/bidding/registration/edit/${id}`)}>
              编辑
            </Button>
          )}
          {canSubmit && (
            <Button onClick={handleSubmit} loading={mutationLoading}>
              提交审批
            </Button>
          )}
          {canApprove && (
            <Button type="primary" onClick={handleApprove} loading={mutationLoading}>
              审批通过
            </Button>
          )}
          {canReject && (
            <Button danger onClick={handleReject} loading={mutationLoading}>
              驳回
            </Button>
          )}
          {canWithdraw && (
            <Button onClick={handleWithdraw} loading={mutationLoading}>
              撤回
            </Button>
          )}
          {canDelete && (
            <Button danger icon={<DeleteOutlined />} onClick={handleDelete}>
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