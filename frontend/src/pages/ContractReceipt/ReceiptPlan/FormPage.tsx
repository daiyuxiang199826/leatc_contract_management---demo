import { useNavigate, useParams } from 'react-router-dom';
import { App, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useReceiptPlanStore } from '../../../stores/receiptPlanStore';
import { ReceiptPlanForm } from './components';

export default function ReceiptPlanFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { message } = App.useApp();
  const { currentPlan, listLoading, mutationLoading, fetchReceiptPlanById, addReceiptPlan, editReceiptPlan } = useReceiptPlanStore();
  const [loading, setLoading] = useState(false);

  const mode = id ? 'edit' : 'create';

  useEffect(() => {
    if (id) {
      fetchReceiptPlanById(id);
    }
  }, [id, fetchReceiptPlanById]);

  const handleSubmit = async (values: unknown) => {
    setLoading(true);
    try {
      if (mode === 'create') {
        await addReceiptPlan(values as Parameters<typeof addReceiptPlan>[0]);
        message.success('创建成功');
      } else {
        await editReceiptPlan(id!, values as Parameters<typeof editReceiptPlan>[1]);
        message.success('更新成功');
      }
      navigate('/contract/receipt/plan');
    } catch {
      // 错误已在 store 中处理
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/contract/receipt/plan');
  };

  if (listLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div>
      {/* 页头 */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid #f0f0f0', background: '#fff' }}>
        <h2 style={{ margin: 0 }}>{mode === 'create' ? '新建收款计划' : '编辑收款计划'}</h2>
      </div>

      {/* 表单 */}
      <ReceiptPlanForm
        mode={mode}
        initialValues={
          currentPlan
            ? {
                contractId: currentPlan.contractId,
                contractNo: currentPlan.contractNo,
                contractName: currentPlan.contractName,
                projectId: currentPlan.projectId,
                projectName: currentPlan.projectName,
                signAmount: currentPlan.signAmount,
                changedAmount: currentPlan.changedAmount,
                details: currentPlan.details,
                remark: currentPlan.remark,
              }
            : undefined
        }
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        loading={loading || mutationLoading}
      />
    </div>
  );
}
