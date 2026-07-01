import { useEffect, useState } from 'react';
import { Form, Input, Button, Space, Card, App, Alert, Modal, Table } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Contract } from '../../../types';
import ReceiptPlanEditTable from './ReceiptPlanEditTable';
import type { ReceiptPlanDetail } from '../../../types';

interface ReceiptPlanFormProps {
  mode: 'create' | 'edit';
  initialValues?: {
    contractId: string;
    contractNo: string;
    contractName: string;
    projectId?: string;
    projectName?: string;
    signAmount: number;
    changedAmount: number;
    details: ReceiptPlanDetail[];
    remark?: string;
  };
  onSubmit: (values: unknown) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

// Mock 合同列表（收款合同）
const mockContracts: Contract[] = [
  {
    id: '1',
    contractNo: 'HT202605001',
    contractName: '智慧城市建设项目采购合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    paymentType: 'receipt',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: 'admin',
    department: '采购部',
    signDate: '2026-05-01',
    effectDate: '2026-05-01',
    startDate: '2026-05-01',
    endDate: '2026-12-31',
    parties: [],
    amount: { priceType: 'total', signAmount: 5000000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2026-05-01',
    updatedAt: '2026-05-01',
  },
  {
    id: '2',
    contractNo: 'HT202605002',
    contractName: '数据中心运维服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    paymentType: 'receipt',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: 'developer',
    department: '运维部',
    signDate: '2026-05-15',
    effectDate: '2026-05-15',
    startDate: '2026-05-15',
    endDate: '2027-05-14',
    parties: [],
    amount: { priceType: 'total', signAmount: 3000000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    createdBy: 'developer',
    createdAt: '2026-05-15',
    updatedAt: '2026-05-15',
  },
  {
    id: '3',
    contractNo: 'HT202605003',
    contractName: '办公设备租赁合同',
    projectId: '3',
    projectName: '办公环境改善项目',
    paymentType: 'receipt',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: 'test',
    department: '行政部',
    signDate: '2026-05-20',
    effectDate: '2026-05-20',
    startDate: '2026-05-20',
    endDate: '2027-05-19',
    parties: [],
    amount: { priceType: 'total', signAmount: 500000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    createdBy: 'test',
    createdAt: '2026-05-20',
    updatedAt: '2026-05-20',
  },
];

export default function ReceiptPlanForm({ mode, initialValues, onSubmit, onCancel, loading }: ReceiptPlanFormProps) {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const [contractModalOpen, setContractModalOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [details, setDetails] = useState<ReceiptPlanDetail[]>(initialValues?.details || []);
  const [amountWarning, setAmountWarning] = useState<string | null>(null);

  // 初始化表单
  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      form.setFieldsValue({
        remark: initialValues.remark,
      });
      setDetails(initialValues.details);
      setSelectedContract({
        id: initialValues.contractId,
        contractNo: initialValues.contractNo,
        contractName: initialValues.contractName,
        projectId: initialValues.projectId,
        projectName: initialValues.projectName,
        amount: { priceType: 'total', signAmount: initialValues.signAmount },
      } as Contract);
    }
  }, [mode, initialValues, form]);

  // 检查金额是否一致
  useEffect(() => {
    if (selectedContract && details.length > 0) {
      const totalPlan = details.reduce((sum, d) => sum + d.planAmount, 0);
      const changedAmount = selectedContract.amount?.signAmount || 0;
      if (Math.abs(totalPlan - changedAmount) > 0.01) {
        setAmountWarning(`计划收款金额合计（${totalPlan.toLocaleString()}）与变更后合同金额（${changedAmount.toLocaleString()}）不一致`);
      } else {
        setAmountWarning(null);
      }
    }
  }, [selectedContract, details]);

  // 选择合同
  const handleSelectContract = (contract: Contract) => {
    setSelectedContract(contract);
    setContractModalOpen(false);
    // 初始化明细
    setDetails([]);
  };

  // 提交
  const handleSubmit = async () => {
    if (!selectedContract) {
      message.error('请选择关联合同');
      return;
    }
    if (details.length === 0) {
      message.error('请添加收款计划明细');
      return;
    }
    // 校验明细
    const invalidDetail = details.find(d => !d.planAmount || !d.planDate);
    if (invalidDetail) {
      message.error('请完善收款计划明细的计划收款金额和计划收款日期');
      return;
    }

    const values = await form.validateFields();
    const submitData = {
      contractId: selectedContract.id,
      contractNo: selectedContract.contractNo,
      contractName: selectedContract.contractName,
      projectId: selectedContract.projectId,
      projectName: selectedContract.projectName,
      signAmount: selectedContract.amount?.signAmount || 0,
      changedAmount: selectedContract.amount?.signAmount || 0,
      details,
      remark: values.remark,
    };
    await onSubmit(submitData);
  };

  return (
    <div style={{ padding: 24 }}>
      <Form form={form} layout="vertical">
        {/* 基本信息 */}
        <Card title="基本信息" style={{ marginBottom: 16 }}>
          <Form.Item label="关联合同" required>
            {mode === 'edit' && selectedContract ? (
              <Input value={`${selectedContract.contractNo} - ${selectedContract.contractName}`} disabled />
            ) : (
              <Space>
                <Input
                  value={selectedContract ? `${selectedContract.contractNo} - ${selectedContract.contractName}` : ''}
                  placeholder="请选择关联合同"
                  readOnly
                  style={{ width: 400 }}
                />
                <Button icon={<SearchOutlined />} onClick={() => setContractModalOpen(true)}>选择合同</Button>
              </Space>
            )}
          </Form.Item>

          {selectedContract && (
            <>
              <Form.Item label="所属项目">
                <Input value={selectedContract.projectName || '-'} disabled />
              </Form.Item>
              <Form.Item label="合同签订金额（元）">
                <Input value={(selectedContract.amount?.signAmount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2 })} disabled />
              </Form.Item>
              <Form.Item label="变更后合同金额（元）">
                <Input value={(selectedContract.amount?.signAmount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2 })} disabled />
              </Form.Item>
            </>
          )}

          <Form.Item name="remark" label="备注">
            <Input.TextArea rows={3} placeholder="请输入备注" />
          </Form.Item>
        </Card>

        {/* 收款计划明细 */}
        <Card title="收款计划明细">
          {amountWarning && (
            <Alert title={amountWarning} type="warning" showIcon style={{ marginBottom: 16 }} />
          )}
          <ReceiptPlanEditTable value={details} onChange={setDetails} />
        </Card>
      </Form>

      {/* 底部操作 */}
      <div style={{ marginTop: 24, textAlign: 'center' }}>
        <Space>
          <Button onClick={onCancel}>取消</Button>
          <Button type="primary" onClick={handleSubmit} loading={loading}>
            {mode === 'create' ? '保存' : '保存'}
          </Button>
        </Space>
      </div>

      {/* 选择合同弹窗 */}
      <Modal
        title="选择关联合同"
        open={contractModalOpen}
        onCancel={() => setContractModalOpen(false)}
        footer={null}
        width={800}
      >
        <div style={{ marginBottom: 16 }}>
          <Input.Search placeholder="搜索合同编号或名称" style={{ width: 300 }} />
        </div>
        <Table
          columns={[
            { title: '合同编号', dataIndex: 'contractNo', key: 'contractNo', width: 140 },
            { title: '合同名称', dataIndex: 'contractName', key: 'contractName', ellipsis: true },
            { title: '所属项目', dataIndex: 'projectName', key: 'projectName', width: 150, ellipsis: true },
            { title: '合同金额', dataIndex: ['amount', 'signAmount'], key: 'signAmount', width: 120, align: 'right', render: (v: number) => v?.toLocaleString() },
            {
              title: '操作',
              key: 'action',
              width: 80,
              render: (_: unknown, record: Contract) => (
                <Button type="link" onClick={() => handleSelectContract(record)}>选择</Button>
              ),
            },
          ]}
          dataSource={mockContracts.filter(c => c.paymentType === 'receipt' && c.status === 'completed')}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Modal>
    </div>
  );
}
