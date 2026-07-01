import { useEffect, useState } from 'react';
import { Form, Input, Button, Space, App, Modal, Table, InputNumber, DatePicker, Select, Row, Col, Upload } from 'antd';
import { SearchOutlined, UploadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Contract, ContractInvoice, ReceiptPlan } from '../../../types';
import type { ReceiptMethod } from '../../../types';
import { RECEIPT_METHOD_OPTIONS } from '../shared/constants';

interface ContractReceiptModalProps {
  mode: 'create' | 'edit';
  initialValues?: ContractReceipt;
  onOk: (values: unknown) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

// Mock 合同列表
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
    parties: [{ id: '1', role: 'partyB', unitId: '1', unitName: '智慧城市科技有限公司' }],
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
    parties: [{ id: '2', role: 'partyB', unitId: '2', unitName: '数据中心运维有限公司' }],
    amount: { priceType: 'total', signAmount: 3000000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    createdBy: 'developer',
    createdAt: '2026-05-15',
    updatedAt: '2026-05-15',
  },
];

// Mock 开票申请列表
const mockInvoices: ContractInvoice[] = [
  { id: '1', invoiceNo: 'KP202606001', contractId: '1', contractNo: 'HT202605001', contractName: '智慧城市建设项目采购合同', priceType: 'total', signAmount: 5000000, changedAmount: 5800000, availableAmount: 5800000, invoiceDate: '2026-06-10', invoiceType: '增值税专用发票', invoiceAmount: 2000000, companyName: '智慧城市科技有限公司', attachments: [], status: 'approved', createdBy: 'admin', createdAt: '2026-06-10', updatedAt: '2026-06-10' },
  { id: '2', invoiceNo: 'KP202606002', contractId: '1', contractNo: 'HT202605001', contractName: '智慧城市建设项目采购合同', priceType: 'total', signAmount: 5000000, changedAmount: 5800000, availableAmount: 3800000, invoiceDate: '2026-06-20', invoiceType: '增值税专用发票', invoiceAmount: 1500000, companyName: '智慧城市科技有限公司', attachments: [], status: 'approved', createdBy: 'developer', createdAt: '2026-06-20', updatedAt: '2026-06-20' },
  { id: '3', invoiceNo: 'KP202606003', contractId: '2', contractNo: 'HT202605002', contractName: '数据中心运维服务合同', priceType: 'total', signAmount: 3000000, changedAmount: 2700000, availableAmount: 2700000, invoiceDate: '2026-06-15', invoiceType: '普通发票', invoiceAmount: 675000, companyName: '数据中心运维有限公司', attachments: [], status: 'approved', createdBy: 'admin', createdAt: '2026-06-15', updatedAt: '2026-06-15' },
];

// Mock 收款计划列表
const mockPlans: ReceiptPlan[] = [
  { id: '1', planNo: 'SKJH202606001', contractId: '1', contractNo: 'HT202605001', contractName: '智慧城市建设项目采购合同', signAmount: 5000000, changedAmount: 5800000, totalPlanAmount: 5800000, periodCount: 3, details: [{ id: '1-1', period: 1, planAmount: 2000000, planDate: '2026-07-01', receivedAmount: 2000000, receiptStatus: 'received' }, { id: '1-2', period: 2, planAmount: 2000000, planDate: '2026-09-01', receivedAmount: 1000000, receiptStatus: 'partial' }, { id: '1-3', period: 3, planAmount: 1800000, planDate: '2026-12-01', receivedAmount: 0, receiptStatus: 'pending' }], status: 'approved', createdBy: 'admin', createdAt: '2026-06-01', updatedAt: '2026-06-01' },
  { id: '2', planNo: 'SKJH202606002', contractId: '2', contractNo: 'HT202605002', contractName: '数据中心运维服务合同', signAmount: 3000000, changedAmount: 2700000, totalPlanAmount: 2700000, periodCount: 4, details: [{ id: '2-1', period: 1, planAmount: 675000, planDate: '2026-06-15', receivedAmount: 675000, receiptStatus: 'received' }, { id: '2-2', period: 2, planAmount: 675000, planDate: '2026-09-15', receivedAmount: 0, receiptStatus: 'pending' }], status: 'approved', createdBy: 'developer', createdAt: '2026-06-02', updatedAt: '2026-06-02' },
];

export default function ContractReceiptModal({ mode, initialValues, onOk, onCancel, loading }: ContractReceiptModalProps) {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const [contractModalOpen, setContractModalOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [invoiceOptions, setInvoiceOptions] = useState<ContractInvoice[]>([]);
  const [planOptions, setPlanOptions] = useState<ReceiptPlan | null>(null);

  // 初始化表单
  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      form.setFieldsValue({
        receivedAmount: initialValues.receivedAmount,
        receivedDate: initialValues.receivedDate ? dayjs(initialValues.receivedDate) : null,
        receiptMethod: initialValues.receiptMethod,
        receiptAccount: initialValues.receiptAccount,
        payer: initialValues.payer,
        remark: initialValues.remark,
      });
      setSelectedContract({
        id: initialValues.contractId,
        contractNo: initialValues.contractNo,
        contractName: initialValues.contractName,
      } as Contract);
      // 设置开票申请选项
      if (initialValues.invoiceId) {
        form.setFieldsValue({ invoiceId: initialValues.invoiceId });
      }
      // 设置收款计划选项
      if (initialValues.planDetailId) {
        form.setFieldsValue({ planDetailId: initialValues.planDetailId });
      }
    }
  }, [mode, initialValues, form]);

  // 选择合同
  const handleSelectContract = (contract: Contract) => {
    setSelectedContract(contract);
    setContractModalOpen(false);
    // 加载关联的开票申请
    const relatedInvoices = mockInvoices.filter(i => i.contractId === contract.id && i.status === 'approved');
    setInvoiceOptions(relatedInvoices);
    // 加载关联的收款计划
    const relatedPlan = mockPlans.find(p => p.contractId === contract.id);
    setPlanOptions(relatedPlan || null);
    // 清空之前的选择
    form.setFieldsValue({ invoiceId: undefined, planDetailId: undefined });
    // 自动填充付款方
    const partyB = contract.parties?.find(p => p.role === 'partyB');
    if (partyB) {
      form.setFieldsValue({ payer: partyB.unitName });
    }
  };

  // 提交
  const handleSubmit = async () => {
    if (!selectedContract) {
      message.error('请选择关联合同');
      return;
    }

    const values = await form.validateFields();
    const selectedInvoice = invoiceOptions.find(i => i.id === values.invoiceId);
    const selectedPlanDetail = planOptions?.details.find(d => d.id === values.planDetailId);

    const submitData = {
      contractId: selectedContract.id,
      contractNo: selectedContract.contractNo,
      contractName: selectedContract.contractName,
      invoiceId: values.invoiceId,
      invoiceNo: selectedInvoice?.invoiceNo,
      planDetailId: values.planDetailId,
      planPeriod: selectedPlanDetail?.period,
      receivedAmount: values.receivedAmount,
      receivedDate: values.receivedDate?.format('YYYY-MM-DD'),
      receiptMethod: values.receiptMethod,
      receiptAccount: values.receiptAccount,
      payer: values.payer,
      remark: values.remark,
    };
    await onOk(submitData);
  };

  return (
    <div>
      <Form form={form} layout="vertical">
        <Row gutter={24}>
          <Col span={24}>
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
          </Col>
        </Row>

        <Row gutter={24}>
          <Col span={12}>
            <Form.Item name="invoiceId" label="关联开票申请">
              <Select
                placeholder="请选择开票申请"
                allowClear
                options={invoiceOptions.map(i => ({ label: `${i.invoiceNo}（${i.invoiceAmount.toLocaleString()}元）`, value: i.id }))}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="planDetailId" label="关联收款计划">
              <Select
                placeholder="请选择收款计划期数"
                allowClear
                options={planOptions?.details.map(d => ({ label: `第${d.period}期（${d.planAmount.toLocaleString()}元）`, value: d.id })) || []}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col span={12}>
            <Form.Item name="receivedAmount" label="实收金额（元）" rules={[{ required: true, message: '请输入金额' }]}>
              <InputNumber min={0} precision={2} style={{ width: '100%' }} placeholder="请输入金额" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="receivedDate" label="实收日期" rules={[{ required: true, message: '请选择日期' }]}>
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col span={12}>
            <Form.Item name="receiptMethod" label="收款方式" rules={[{ required: true, message: '请选择收款方式' }]}>
              <Select options={RECEIPT_METHOD_OPTIONS} placeholder="请选择" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="receiptAccount" label="收款账号">
              <Input placeholder="请输入我方收款账号" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col span={12}>
            <Form.Item name="payer" label="付款方">
              <Input placeholder="请输入付款方名称" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="附件">
              <Upload beforeUpload={() => false} maxCount={5}>
                <Button icon={<UploadOutlined />}>点击上传</Button>
              </Upload>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="remark" label="收款备注">
          <Input.TextArea rows={3} placeholder="请输入备注" />
        </Form.Item>
      </Form>

      {/* 底部操作 */}
      <div style={{ marginTop: 24, textAlign: 'right' }}>
        <Space>
          <Button onClick={onCancel}>取消</Button>
          <Button type="primary" onClick={handleSubmit} loading={loading}>
            确定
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
