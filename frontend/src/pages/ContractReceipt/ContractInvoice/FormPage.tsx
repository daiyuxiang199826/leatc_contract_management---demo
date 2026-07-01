import { useNavigate, useParams } from 'react-router-dom';
import { App, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useContractInvoiceStore } from '../../../stores/contractInvoiceStore';
import { ContractInvoiceForm } from './components';

export default function ContractInvoiceFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { message } = App.useApp();
  const { currentInvoice, listLoading, mutationLoading, fetchInvoiceById, addInvoice, editInvoice } = useContractInvoiceStore();
  const [loading, setLoading] = useState(false);

  const mode = id ? 'edit' : 'create';

  useEffect(() => {
    if (id) {
      fetchInvoiceById(id);
    }
  }, [id, fetchInvoiceById]);

  const handleSubmit = async (values: unknown) => {
    setLoading(true);
    try {
      if (mode === 'create') {
        await addInvoice(values as Parameters<typeof addInvoice>[0]);
        message.success('创建成功');
      } else {
        await editInvoice(id!, values as Parameters<typeof editInvoice>[1]);
        message.success('更新成功');
      }
      navigate('/contract/receipt/invoice');
    } catch {
      // 错误已在 store 中处理
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/contract/receipt/invoice');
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
        <h2 style={{ margin: 0 }}>{mode === 'create' ? '新建开票申请' : '编辑开票申请'}</h2>
      </div>

      {/* 表单 */}
      <ContractInvoiceForm
        mode={mode}
        initialValues={
          currentInvoice
            ? {
                contractId: currentInvoice.contractId,
                contractNo: currentInvoice.contractNo,
                contractName: currentInvoice.contractName,
                projectId: currentInvoice.projectId,
                projectName: currentInvoice.projectName,
                priceType: currentInvoice.priceType,
                signAmount: currentInvoice.signAmount,
                changedAmount: currentInvoice.changedAmount,
                availableAmount: currentInvoice.availableAmount,
                invoiceNo: currentInvoice.invoiceNo,
                invoiceDate: currentInvoice.invoiceDate,
                invoiceType: currentInvoice.invoiceType,
                invoiceAmount: currentInvoice.invoiceAmount,
                taxRate: currentInvoice.taxRate,
                taxAmount: currentInvoice.taxAmount,
                companyName: currentInvoice.companyName,
                taxNo: currentInvoice.taxNo,
                invoiceAddress: currentInvoice.invoiceAddress,
                invoicePhone: currentInvoice.invoicePhone,
                bankName: currentInvoice.bankName,
                bankAccount: currentInvoice.bankAccount,
                remark: currentInvoice.remark,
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
