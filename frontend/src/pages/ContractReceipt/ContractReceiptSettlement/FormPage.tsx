import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useReceiptSettlementStore } from '@/stores/receiptSettlementStore';
import { SettlementForm } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '@/styles/listPage';
import '@/styles/listPage.css';

export default function SettlementFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentSettlement, listLoading, mutationLoading, fetchSettlementById, addSettlement, editSettlement } = useReceiptSettlementStore();
  const { message } = App.useApp();

  const isEdit = Boolean(id);
  const pageTitle = isEdit ? '编辑收款合同结算' : '新建收款合同结算';

  useEffect(() => {
    if (isEdit && id) {
      fetchSettlementById(id);
    }
  }, [isEdit, id, fetchSettlementById]);

  const handleSubmit = async (values: unknown) => {
    try {
      if (isEdit && id) {
        await editSettlement(id, values as Parameters<typeof editSettlement>[1]);
        message.success('更新成功');
      } else {
        await addSettlement(values as Parameters<typeof addSettlement>[0]);
        message.success('创建成功');
      }
      navigate('/contract/receipt/settlement');
    } catch {
      // 错误已在 store 中处理
    }
  };

  if (listLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={listContainerStyle}>
      {/* 页头 */}
      <div style={pageHeaderStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/receipt/settlement')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>{pageTitle}</span>
        </div>
        <Space>
          <Button onClick={() => navigate('/contract/receipt/settlement')}>取消</Button>
          <Button form="settlement-form" htmlType="submit" type="primary" loading={mutationLoading}>
            保存
          </Button>
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <SettlementForm
          mode={isEdit ? 'edit' : 'create'}
          initialValues={isEdit && currentSettlement ? {
            contractId: currentSettlement.contractId,
            contractNo: currentSettlement.contractNo,
            contractName: currentSettlement.contractName,
            projectId: currentSettlement.projectId,
            projectName: currentSettlement.projectName,
            signAmount: currentSettlement.signAmount,
            changedAmount: currentSettlement.changedAmount,
            receivedAmount: currentSettlement.receivedAmount,
            uncollectedAmount: currentSettlement.uncollectedAmount,
            settlementAmount: currentSettlement.settlementAmount,
            settlementDifference: currentSettlement.settlementDifference,
            settlementDate: currentSettlement.settlementDate,
            uncollectedHandling: currentSettlement.uncollectedHandling,
            uncollectedHandlingRemark: currentSettlement.uncollectedHandlingRemark,
            settlementRemark: currentSettlement.settlementRemark,
            remark: currentSettlement.remark,
          } : undefined}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}