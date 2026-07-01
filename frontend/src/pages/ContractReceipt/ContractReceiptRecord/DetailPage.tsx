import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Tabs, Card } from 'antd';
import { ArrowLeftOutlined, EditOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useContractReceiptStore } from '@/stores/contractReceiptStore';
import { ContractReceiptDetail } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '@/styles/listPage';
import '@/styles/listPage.css';
import { ProcessDiagram, FlowComments, OperationLog } from '@/components/process';
import { fetchProcessData } from '@/mock';
import type { ProcessNode, ProcessRecord, FlowComment } from '@/types';

export default function ContractReceiptDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentReceipt, listLoading, mutationLoading, fetchReceiptById, submitReceipt, approveReceipt } = useContractReceiptStore();
  const { message, modal } = App.useApp();

  const [processNodes, setProcessNodes] = useState<ProcessNode[]>([]);
  const [processRecords, setProcessRecords] = useState<ProcessRecord[]>([]);
  const [flowComments, setFlowComments] = useState<FlowComment[]>([]);
  const [processLoading, setProcessLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchReceiptById(id);
    }
  }, [id, fetchReceiptById]);

  useEffect(() => {
    if (currentReceipt) {
      setProcessLoading(true);
      fetchProcessData(currentReceipt.status).then((data) => {
        setProcessNodes(data.nodes);
        setProcessRecords(data.records);
        setFlowComments(data.comments);
        setProcessLoading(false);
      });
    }
  }, [currentReceipt]);

  const handleSubmit = async () => {
    if (!id) return;
    try {
      await submitReceipt(id);
      message.success('提交审批成功');
    } catch {
      // 错误已在 store 中处理
    }
  };

  const handleApprove = () => {
    modal.confirm({
      title: '确认审批通过',
      content: '确定要审批通过该收款记录吗？',
      onOk: async () => {
        try {
          await approveReceipt(id!);
          message.success('审批通过成功');
        } catch {
          // 错误已在 store 中处理
        }
      },
    });
  };

  if (listLoading || processLoading) {
    return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  }
  if (!currentReceipt) {
    return <div style={{ padding: 24 }}>数据不存在</div>;
  }

  const canEdit = currentReceipt.status === 'draft' || currentReceipt.status === 'rejected';
  const canSubmit = currentReceipt.status === 'draft';
  const canApprove = currentReceipt.status === 'pending';

  // Tab 配置
  const tabItems = [
    {
      key: 'form',
      label: '流程表单',
      children: (
        <>
          <ContractReceiptDetail data={currentReceipt} />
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
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/receipt/collection')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>收款详情</span>
        </div>
        <Space>
          {canEdit && (
            <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/contract/receipt/collection`)}>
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
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <Tabs items={tabItems} />
      </div>
    </div>
  );
}