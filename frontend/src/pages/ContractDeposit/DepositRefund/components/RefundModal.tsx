import { useEffect, useState } from 'react';
import { Modal, Form, Input, InputNumber, DatePicker, Select, Upload, Button, Space } from 'antd';
import { App } from 'antd';
import dayjs from 'dayjs';
import type { PerformanceDepositRefund, PerformanceDepositRefundMethod } from '@/types';
import { REFUND_METHOD_OPTIONS } from '../shared/constants';
import ContractSelectModal from './ContractSelectModal';

// 合同类型定义
interface ContractInfo {
  id: string;
  contractNo: string;
  contractName: string;
  projectId: string;
  projectName: string;
  partyB: string;
  contractDepositAmount: number;
  collectedAmount: number;
  refundedAmount: number;
  availableRefundAmount: number;
  signDate?: string;
}

interface RefundModalProps {
  open: boolean;
  mode: 'create' | 'edit' | 'view';
  initialValues?: PerformanceDepositRefund | null;
  onOk: (data: Omit<PerformanceDepositRefund, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onCancel: () => void;
  confirmLoading?: boolean;
}

export default function RefundModal({
  open,
  mode,
  initialValues,
  onOk,
  onCancel,
  confirmLoading,
}: RefundModalProps) {
  const [form] = Form.useForm();
  const { message: messageApi } = App.useApp();

  // 选中的合同信息
  const [selectedContract, setSelectedContract] = useState<ContractInfo | null>(null);

  // 合同选择弹窗状态
  const [contractSelectOpen, setContractSelectOpen] = useState(false);

  // 弹窗标题
  const getModalTitle = () => {
    switch (mode) {
      case 'create':
        return '退还登记';
      case 'edit':
        return '编辑退还登记';
      case 'view':
        return '退还详情';
      default:
        return '退还登记';
    }
  };

  // 初始化表单
  useEffect(() => {
    if (open && initialValues) {
      form.setFieldsValue({
        ...initialValues,
        // 日期字段需要转换为 dayjs 对象，空字符串不设置
        refundDate: initialValues.refundDate ? dayjs(initialValues.refundDate, 'YYYY-MM-DD') : undefined,
        attachments: initialValues.attachments?.map((url, index) => ({
          uid: `${index}`,
          name: url,
          status: 'done',
          url,
        })) || [],
      });
      // 设置选中的合同
      if (initialValues.contractId) {
        setSelectedContract({
          id: initialValues.contractId,
          contractNo: initialValues.contractNo,
          contractName: initialValues.contractName,
          projectId: initialValues.projectId || '',
          projectName: initialValues.projectName || '',
          partyB: initialValues.partyB,
          contractDepositAmount: initialValues.contractDepositAmount,
          collectedAmount: initialValues.collectedAmount,
          refundedAmount: initialValues.refundedAmount,
          availableRefundAmount: initialValues.availableRefundAmount,
        });
      }
    } else if (open && mode === 'create') {
      form.resetFields();
      setSelectedContract(null);
    }
  }, [open, initialValues, mode, form]);

  // 合同选择回调
  const handleContractSelect = (contract: ContractInfo) => {
    setSelectedContract(contract);
    setContractSelectOpen(false);
  };

  // 提交表单
  const handleOk = async () => {
    if (mode === 'view') {
      onCancel();
      return;
    }

    try {
      const values = await form.validateFields();

      // 校验必须选择合同
      if (!selectedContract && mode === 'create') {
        messageApi.error('请先选择关联合同');
        return;
      }

      // 校验退还金额不能超过可退金额
      const availableAmount = selectedContract?.availableRefundAmount || initialValues?.availableRefundAmount || 0;
      if (values.currentRefundAmount > availableAmount) {
        messageApi.error(`本次退还金额不能超过可退金额 ${availableAmount.toLocaleString()} 元`);
        return;
      }

      const submitData = {
        refundNo: values.refundNo,
        contractId: selectedContract?.id || initialValues?.contractId || '',
        contractNo: selectedContract?.contractNo || initialValues?.contractNo || '',
        contractName: selectedContract?.contractName || initialValues?.contractName || '',
        projectId: selectedContract?.projectId || initialValues?.projectId,
        projectName: selectedContract?.projectName || initialValues?.projectName,
        partyB: selectedContract?.partyB || initialValues?.partyB || '',
        contractDepositAmount: selectedContract?.contractDepositAmount || initialValues?.contractDepositAmount || 0,
        collectedAmount: selectedContract?.collectedAmount || initialValues?.collectedAmount || 0,
        refundedAmount: selectedContract?.refundedAmount || initialValues?.refundedAmount || 0,
        availableRefundAmount: selectedContract?.availableRefundAmount || initialValues?.availableRefundAmount || 0,
        currentRefundAmount: values.currentRefundAmount,
        refundDate: values.refundDate?.format('YYYY-MM-DD') || '',
        refundMethod: values.refundMethod as PerformanceDepositRefundMethod,
        refundAccount: values.refundAccount || '',
        refundRemark: values.refundRemark || '',
        attachments: values.attachments?.map((file: { url?: string; name?: string }) => file.url || file.name) || [],
        // 计算退还状态
        status: (selectedContract?.refundedAmount || initialValues?.refundedAmount || 0) + values.currentRefundAmount >= (selectedContract?.collectedAmount || initialValues?.collectedAmount || 0) ? 'full' : 'partial',
        createdBy: initialValues?.createdBy || '当前用户',
      };

      await onOk(submitData);
      messageApi.success(mode === 'create' ? '退还登记成功' : '编辑成功');
      form.resetFields();
      setSelectedContract(null);
    } catch (error) {
      // 表单校验失败或提交失败
      console.error('提交失败:', error);
    }
  };

  // 上传前处理（阻止自动上传）
  const beforeUpload = () => false;

  // 金额格式化
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <Modal
      title={getModalTitle()}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      width={800}
      destroyOnHidden
      confirmLoading={confirmLoading}
      footer={
        mode === 'view'
          ? [
              <Button key="close" onClick={onCancel}>
                关闭
              </Button>,
            ]
          : [
              <Button key="cancel" onClick={onCancel}>
                取消
              </Button>,
              <Button key="ok" type="primary" loading={confirmLoading} onClick={handleOk}>
                确定
              </Button>,
            ]
      }
    >
      <Form form={form} layout="horizontal" labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} labelAlign="left" disabled={mode === 'view'}>
        {/* 合同选择（仅新建模式显示） */}
        {mode === 'create' && (
          <Form.Item
            label="关联合同"
            required
          >
            <Space>
              <Input
                value={selectedContract ? `${selectedContract.contractNo} - ${selectedContract.contractName}` : ''}
                placeholder="请选择需要退还履约保证金的合同"
                readOnly
                style={{ width: 400 }}
              />
              <Button type="primary" onClick={() => setContractSelectOpen(true)}>
                选择合同
              </Button>
            </Space>
          </Form.Item>
        )}

        {/* 关联合同信息（选择后自动显示，只读） */}
        {selectedContract && (
          <>
            <Form.Item label="关联合同编号">
              <Input value={selectedContract.contractNo} disabled />
            </Form.Item>
            <Form.Item label="关联合同名称">
              <Input value={selectedContract.contractName} disabled />
            </Form.Item>
            <Form.Item label="所属项目">
              <Input value={selectedContract.projectName} disabled />
            </Form.Item>
            <Form.Item label="签约方（乙方）">
              <Input value={selectedContract.partyB} disabled />
            </Form.Item>
            {/* 保证金金额信息 */}
            <Form.Item label="履约保证金（元）">
              <InputNumber
                value={selectedContract.contractDepositAmount}
                disabled
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                precision={2}
              />
            </Form.Item>
            <Form.Item label="已收取金额（元）">
              <InputNumber
                value={selectedContract.collectedAmount}
                disabled
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                precision={2}
              />
            </Form.Item>
            <Form.Item label="已退金额（元）">
              <InputNumber
                value={selectedContract.refundedAmount}
                disabled
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                precision={2}
              />
            </Form.Item>
            <Form.Item label="可退金额（元）">
              <InputNumber
                value={selectedContract.availableRefundAmount}
                disabled
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                precision={2}
              />
            </Form.Item>
          </>
        )}

        {/* 编辑/查看模式显示合同信息 */}
        {mode !== 'create' && initialValues && (
          <>
            <Form.Item label="关联合同编号">
              <Input value={initialValues.contractNo} disabled />
            </Form.Item>
            <Form.Item label="关联合同名称">
              <Input value={initialValues.contractName} disabled />
            </Form.Item>
            <Form.Item label="所属项目">
              <Input value={initialValues.projectName || '-'} disabled />
            </Form.Item>
            <Form.Item label="签约方（乙方）">
              <Input value={initialValues.partyB} disabled />
            </Form.Item>
            {/* 保证金金额信息 */}
            <Form.Item label="履约保证金（元）">
              <InputNumber
                value={initialValues.contractDepositAmount}
                disabled
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                precision={2}
              />
            </Form.Item>
            <Form.Item label="已收取金额（元）">
              <InputNumber
                value={initialValues.collectedAmount}
                disabled
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                precision={2}
              />
            </Form.Item>
            <Form.Item label="已退金额（元）">
              <InputNumber
                value={initialValues.refundedAmount}
                disabled
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                precision={2}
              />
            </Form.Item>
            <Form.Item label="可退金额（元）">
              <InputNumber
                value={initialValues.availableRefundAmount}
                disabled
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                precision={2}
              />
            </Form.Item>
          </>
        )}

        {/* 退还登记信息 */}
        <Form.Item
          name="refundNo"
          label="退还编号"
          rules={[{ required: true, message: '请输入退还编号' }]}
        >
          <Input placeholder="请输入退还编号" disabled={mode === 'edit'} />
        </Form.Item>
        <Form.Item
          name="currentRefundAmount"
          label="本次退还金额（元）"
          rules={[
            { required: true, message: '请输入本次退还金额' },
            { type: 'number', min: 0, message: '金额不能小于0' },
          ]}
          extra={selectedContract ? `可退金额：${formatAmount(selectedContract.availableRefundAmount)} 元` : ''}
        >
          <InputNumber
            placeholder="请输入本次退还金额"
            style={{ width: '100%' }}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            precision={2}
            min={0}
            max={selectedContract?.availableRefundAmount || initialValues?.availableRefundAmount}
          />
        </Form.Item>
        <Form.Item
          name="refundDate"
          label="退还日期"
          rules={[{ required: true, message: '请选择退还日期' }]}
        >
          <DatePicker style={{ width: '100%' }} placeholder="请选择退还日期" />
        </Form.Item>
        <Form.Item
          name="refundMethod"
          label="退还方式"
          rules={[{ required: true, message: '请选择退还方式' }]}
        >
          <Select placeholder="请选择退还方式" options={REFUND_METHOD_OPTIONS} />
        </Form.Item>
        <Form.Item name="refundAccount" label="退还账号信息">
          <Input placeholder="请输入退还至对方账户信息" />
        </Form.Item>
        <Form.Item name="refundRemark" label="退还说明">
          <Input.TextArea placeholder="请输入退还说明" rows={3} />
        </Form.Item>
        <Form.Item name="attachments" label="附件" valuePropName="fileList">
          <Upload beforeUpload={beforeUpload} listType="text">
            <Button>上传退款凭证</Button>
          </Upload>
        </Form.Item>
      </Form>

      {/* 合同选择弹窗 */}
      <ContractSelectModal
        open={contractSelectOpen}
        onSelect={handleContractSelect}
        onCancel={() => setContractSelectOpen(false)}
      />
    </Modal>
  );
}