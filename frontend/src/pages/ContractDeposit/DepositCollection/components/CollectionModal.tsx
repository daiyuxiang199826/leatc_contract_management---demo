import { useEffect, useState } from 'react';
import { Modal, Form, Input, InputNumber, DatePicker, Select, Upload, Button, Space } from 'antd';
import { App } from 'antd';
import dayjs from 'dayjs';
import type { PerformanceDepositCollection, PerformanceDepositCollectionMethod } from '@/types';
import { COLLECTION_METHOD_OPTIONS } from '../shared/constants';
import ContractSelectModal from './ContractSelectModal';

// 合同类型定义
interface ContractInfo {
  id: string;
  contractNo: string;
  contractName: string;
  partyB: string;
  contractDepositAmount: number;
  signDate?: string;
}

interface CollectionModalProps {
  open: boolean;
  mode: 'create' | 'edit' | 'view';
  initialValues?: PerformanceDepositCollection | null;
  onOk: (data: Omit<PerformanceDepositCollection, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onCancel: () => void;
  confirmLoading?: boolean;
}

export default function CollectionModal({
  open,
  mode,
  initialValues,
  onOk,
  onCancel,
  confirmLoading,
}: CollectionModalProps) {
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
        return '收取登记';
      case 'edit':
        return '编辑收取登记';
      case 'view':
        return '收取详情';
      default:
        return '收取登记';
    }
  };

  // 初始化表单
  useEffect(() => {
    if (open && initialValues) {
      form.setFieldsValue({
        ...initialValues,
        // 日期字段需要转换为 dayjs 对象，空字符串不设置
        collectionDate: initialValues.collectionDate ? dayjs(initialValues.collectionDate, 'YYYY-MM-DD') : undefined,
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
          partyB: initialValues.partyB,
          contractDepositAmount: initialValues.contractDepositAmount,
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

      const submitData = {
        collectionNo: values.collectionNo,
        contractId: selectedContract?.id || initialValues?.contractId || '',
        contractNo: selectedContract?.contractNo || initialValues?.contractNo || '',
        contractName: selectedContract?.contractName || initialValues?.contractName || '',
        partyB: selectedContract?.partyB || initialValues?.partyB || '',
        contractDepositAmount: selectedContract?.contractDepositAmount || initialValues?.contractDepositAmount || 0,
        actualCollectionAmount: values.actualCollectionAmount,
        collectionDate: values.collectionDate?.format('YYYY-MM-DD') || '',
        collectionMethod: values.collectionMethod as PerformanceDepositCollectionMethod,
        collectionAccount: values.collectionAccount || '',
        collectionRemark: values.collectionRemark || '',
        attachments: values.attachments?.map((file: { url?: string; name?: string }) => file.url || file.name) || [],
        status: values.actualCollectionAmount >= (selectedContract?.contractDepositAmount || initialValues?.contractDepositAmount || 0) ? 'collected' : 'partial',
        createdBy: initialValues?.createdBy || '当前用户',
      };

      await onOk(submitData);
      messageApi.success(mode === 'create' ? '收取登记成功' : '编辑成功');
      form.resetFields();
      setSelectedContract(null);
    } catch (error) {
      // 表单校验失败或提交失败
      console.error('提交失败:', error);
    }
  };

  // 上传前处理（阻止自动上传）
  const beforeUpload = () => false;

  return (
    <Modal
      title={getModalTitle()}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      width={700}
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
                placeholder="请选择关联合同"
                readOnly
                style={{ width: 350 }}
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
            <Form.Item label="签约方（乙方）">
              <Input value={selectedContract.partyB} disabled />
            </Form.Item>
            <Form.Item label="合同约定保证金金额（元）">
              <InputNumber
                value={selectedContract.contractDepositAmount}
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
            <Form.Item label="签约方（乙方）">
              <Input value={initialValues.partyB} disabled />
            </Form.Item>
            <Form.Item label="合同约定保证金金额（元）">
              <InputNumber
                value={initialValues.contractDepositAmount}
                disabled
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                precision={2}
              />
            </Form.Item>
          </>
        )}

        {/* 收取登记信息 */}
        <Form.Item
          name="collectionNo"
          label="收取编号"
          rules={[{ required: true, message: '请输入收取编号' }]}
        >
          <Input placeholder="请输入收取编号" disabled={mode === 'edit'} />
        </Form.Item>
        <Form.Item
          name="actualCollectionAmount"
          label="实际收取金额（元）"
          rules={[
            { required: true, message: '请输入实际收取金额' },
            { type: 'number', min: 0, message: '金额不能小于0' },
          ]}
        >
          <InputNumber
            placeholder="请输入实际收取金额"
            style={{ width: '100%' }}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            precision={2}
            min={0}
          />
        </Form.Item>
        <Form.Item
          name="collectionDate"
          label="收取日期"
          rules={[{ required: true, message: '请选择收取日期' }]}
        >
          <DatePicker style={{ width: '100%' }} placeholder="请选择收取日期" />
        </Form.Item>
        <Form.Item
          name="collectionMethod"
          label="收取方式"
          rules={[{ required: true, message: '请选择收取方式' }]}
        >
          <Select placeholder="请选择收取方式" options={COLLECTION_METHOD_OPTIONS} />
        </Form.Item>
        <Form.Item name="collectionAccount" label="收款账号">
          <Input placeholder="请输入收款账号" />
        </Form.Item>
        <Form.Item name="collectionRemark" label="收取说明">
          <Input.TextArea placeholder="请输入收取说明" rows={3} />
        </Form.Item>
        <Form.Item name="attachments" label="附件" valuePropName="fileList">
          <Upload beforeUpload={beforeUpload} listType="text">
            <Button>上传收款凭证</Button>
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