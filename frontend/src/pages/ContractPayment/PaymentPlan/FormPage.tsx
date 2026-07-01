import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { usePaymentPlanStore } from '../../../stores/paymentPlanStore';
import { PaymentPlanForm } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '../../../styles/listPage';
import '../../../styles/listPage.css';

export default function PaymentPlanFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentPlan, listLoading, mutationLoading, fetchPaymentPlanById, addPaymentPlan, editPaymentPlan } = usePaymentPlanStore();
  const { message } = App.useApp();

  const isEdit = Boolean(id);
  const pageTitle = isEdit ? '编辑付款计划' : '新建付款计划';

  useEffect(() => {
    if (isEdit && id) {
      fetchPaymentPlanById(id);
    }
  }, [isEdit, id, fetchPaymentPlanById]);

  const handleSubmit = async (values: unknown) => {
    try {
      if (isEdit && id) {
        await editPaymentPlan(id, values as Parameters<typeof editPaymentPlan>[1]);
        message.success('更新成功');
      } else {
        await addPaymentPlan(values as Parameters<typeof addPaymentPlan>[0]);
        message.success('创建成功');
      }
      navigate('/contract/payment/plan');
    } catch {
      // 错误已在 store 中处理
    }
  };

  if (listLoading) {
    return <Spin style={{ display: 'block', margin: '100px auto' }} />;
  }

  return (
    <div style={listContainerStyle}>
      {/* 页头 */}
      <div style={pageHeaderStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>{pageTitle}</span>
        </div>
        <Space>
          <Button onClick={() => navigate(-1)}>取消</Button>
          <Button form="payment-plan-form" htmlType="submit" type="primary" loading={mutationLoading}>保存</Button>
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <PaymentPlanForm
          mode={isEdit ? 'edit' : 'create'}
          initialValues={isEdit && currentPlan ? {
            contractId: currentPlan.contractId,
            contractNo: currentPlan.contractNo,
            contractName: currentPlan.contractName,
            projectId: currentPlan.projectId,
            projectName: currentPlan.projectName,
            signAmount: currentPlan.signAmount,
            changedAmount: currentPlan.changedAmount,
            details: currentPlan.details,
            remark: currentPlan.remark,
          } : undefined}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
