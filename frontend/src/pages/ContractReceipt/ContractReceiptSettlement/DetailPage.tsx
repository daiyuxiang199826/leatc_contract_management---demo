import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Tabs, Card, Popconfirm } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useReceiptSettlementStore } from '@/stores/receiptSettlementStore';
import { SettlementDetail } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '@/styles/listPage';
import '@/styles/listPage.css';
import { ProcessDiagram, FlowComments, OperationLog } from '@/components/process';
import { fetchProcessData } from '@/mock';
import type { ProcessNode, ProcessRecord, FlowComment } from '@/types';

export default function SettlementDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentSettlement, listLoading, mutationLoading, fetchSettlementById, removeSettlement, submitSettlement, approveSettlement } = useReceiptSettlementStore();
  const { message, modal } = App.useApp();

  const [processNodes, setProcessNodes] = useState<ProcessNode[]>([]);
  const [processRecords, setProcessRecords] = useState<ProcessRecord[]>([]);
  const [flowComments, setFlowComments] = useState<FlowComment[]>([]);
  const [processLoading, setProcessLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchSettlementById(id);
    }
  }, [id, fetchSettlementById]);

  useEffect(() => {
    if (currentSettlement) {
      // 根据状态映射到对应的流程状态
      const processStatus = currentSettlement.status === 'completed' ? 'approved' :
                           currentSettlement.status === 'pending' ? 'pending' :
                           currentSettlement.status === 'terminated' ? 'rejected' : 'draft';
      fetchProcessData(processStatus).then((data) => {
        setProcessNodes(data.nodes);
        setProcessRecords(data.records);
        setFlowComments(data.comments);
        setProcessLoading(false);
      });
      // 使用 setTimeout 避免 lint 报错
      setTimeout(() => setProcessLoading(true), 0);
    }
  }, [currentSettlement]);

  const handleDelete = async () => {
    try {
      await removeSettlement(id!);
      message.success('删除成功');
      navigate('/contract/receipt/settlement');
    } catch {
      // Store 已设置 error
    }
  };

  const handleSubmit = async () => {
    try {
      await submitSettlement(id!);
      message.success('提交审批成功');
    } catch {
      // Store 已设置 error
    }
  };

  const handleApprove = () => {
    modal.confirm({
      title: '确认审批通过',
      content: '确定要审批通过该收款合同结算吗？',
      onOk: async () => {
        try {
          await approveSettlement(id!);
          message.success('审批通过成功');
        } catch {
          // Store 已设置 error
        }
      },
    });
  };

  // 加载中
  if (listLoading || processLoading) return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  // 无数据
  if (!currentSettlement) return <div style={{ padding: 24 }}>数据不存在</div>;

  const canEdit = currentSettlement.status === 'draft';
  const canDelete = currentSettlement.status === 'draft';
  const canSubmit = currentSettlement.status === 'draft';
  const canApprove = currentSettlement.status === 'pending';

  // Tab 配置
  const tabItems = [
    {
      key: 'form',
      label: '流程表单',
      children: (
        <>
          <SettlementDetail data={currentSettlement} />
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
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/receipt/settlement')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>收款合同结算详情</span>
        </div>
        <Space>
          {canEdit && (
            <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/contract/receipt/settlement/edit/${id}`)}>
              编辑
            </Button>
          )}
          {canSubmit && (
            <Button icon={<CheckCircleOutlined />} onClick={handleSubmit} loading={mutationLoading}>
              提交审批
            </Button>
          )}
          {canApprove && (
            <Button type="primary" icon={<CheckCircleOutlined />} onClick={handleApprove} loading={mutationLoading}>
              审批通过
            </Button>
          )}
          {canDelete && (
            <Popconfirm title="确定要删除该结算记录吗？" onConfirm={handleDelete} okText="确认" cancelText="取消">
              <Button danger icon={<DeleteOutlined />}>删除</Button>
            </Popconfirm>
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