import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useContractPaymentStore } from '../../../stores/contractPaymentStore';
import { ContractPaymentForm } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '../../../styles/listPage';
import '../../../styles/listPage.css';

export default function ContractPaymentFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentPayment, listLoading, mutationLoading, fetchPaymentById, addPayment, editPayment } = useContractPaymentStore();
  const { message } = App.useApp();

  const isEdit = Boolean(id);
  const pageTitle = isEdit ? '编辑付款申请' : '新建付款申请';

  useEffect(() => {
    if (isEdit && id) {
      fetchPaymentById(id);
    }
  }, [isEdit, id, fetchPaymentById]);

  const handleSubmit = async (values: unknown) => {
    try {
      if (isEdit && id) {
        await editPayment(id, values as Parameters<typeof editPayment>[1]);
        message.success('更新成功');
        navigate('/contract/payment/payment');
      } else {
        await addPayment(values as Parameters<typeof addPayment>[0]);
        message.success('创建成功');
        navigate('/contract/payment/payment');
      }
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
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/payment/payment')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>{pageTitle}</span>
        </div>
        <Space>
          <Button onClick={() => navigate('/contract/payment/payment')}>取消</Button>
          <Button form="contract-payment-form" htmlType="submit" type="primary" loading={mutationLoading}>
            保存
          </Button>
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <ContractPaymentForm
          mode={isEdit ? 'edit' : 'create'}
          initialValues={isEdit && currentPayment ? {
            contractId: currentPayment.contractId,
            contractNo: currentPayment.contractNo,
            contractName: currentPayment.contractName,
            projectId: currentPayment.projectId,
            projectName: currentPayment.projectName,
            priceType: currentPayment.priceType,
            signAmount: currentPayment.signAmount,
            changedAmount: currentPayment.changedAmount,
            accumulatedPaid: currentPayment.accumulatedPaid,
            applicationDate: currentPayment.applicationDate,
            purposeDescription: currentPayment.purposeDescription,
            planPeriods: currentPayment.planPeriods,
            payees: currentPayment.payees,
            remark: currentPayment.remark,
          } : undefined}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
