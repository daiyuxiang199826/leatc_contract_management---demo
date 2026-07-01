import { useEffect, useState } from 'react';
import { Form, Input, Button, Space, Card, App, Modal, Table, InputNumber, DatePicker, Select, Row, Col } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Contract } from '../../../types';
import type { InvoiceType } from '../../../types';
import { INVOICE_TYPE_OPTIONS } from '../shared/constants';

interface ContractInvoiceFormProps {
  mode: 'create' | 'edit';
  initialValues?: {
    contractId: string;
    contractNo: string;
    contractName: string;
    projectId?: string;
    projectName?: string;
    priceType: string;
    signAmount: number;
    changedAmount: number;
    availableAmount: number;
    invoiceNo?: string;
    invoiceDate: string;
    invoiceType: InvoiceType;
    invoiceAmount: number;
    taxRate?: number;
    taxAmount?: number;
    companyName: string;
    taxNo?: string;
    invoiceAddress?: string;
    invoicePhone?: string;
    bankName?: string;
    bankAccount?: string;
    remark?: string;
  };
  onSubmit: (values: unknown) => Promise<void>;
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

const formatAmount = (amount: number) => {
  return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export default function ContractInvoiceForm({ mode, initialValues, onSubmit, onCancel, loading }: ContractInvoiceFormProps) {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const [contractModalOpen, setContractModalOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);

  // 计算税额
  const invoiceAmount = Form.useWatch('invoiceAmount', form);
  const taxRate = Form.useWatch('taxRate', form);

  // 初始化表单
  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      form.setFieldsValue({
        invoiceNo: initialValues.invoiceNo,
        invoiceDate: initialValues.invoiceDate ? dayjs(initialValues.invoiceDate) : null,
        invoiceType: initialValues.invoiceType,
        invoiceAmount: initialValues.invoiceAmount,
        taxRate: initialValues.taxRate,
        companyName: initialValues.companyName,
        taxNo: initialValues.taxNo,
        invoiceAddress: initialValues.invoiceAddress,
        invoicePhone: initialValues.invoicePhone,
        bankName: initialValues.bankName,
        bankAccount: initialValues.bankAccount,
        remark: initialValues.remark,
      });
      setSelectedContract({
        id: initialValues.contractId,
        contractNo: initialValues.contractNo,
        contractName: initialValues.contractName,
        projectId: initialValues.projectId,
        projectName: initialValues.projectName,
        priceType: initialValues.priceType as 'total' | 'unit' | 'rate',
        amount: { priceType: 'total', signAmount: initialValues.signAmount },
        parties: [{ id: '1', role: 'partyB', unitId: '1', unitName: initialValues.companyName }],
      } as Contract);
    }
  }, [mode, initialValues, form]);

  // 自动计算税额
  useEffect(() => {
    if (invoiceAmount && taxRate) {
      const taxAmount = invoiceAmount * taxRate / 100;
      form.setFieldsValue({ taxAmount });
    }
  }, [invoiceAmount, taxRate, form]);

  // 选择合同
  const handleSelectContract = (contract: Contract) => {
    setSelectedContract(contract);
    setContractModalOpen(false);
    // 自动填充开票公司名称
    const partyB = contract.parties.find(p => p.role === 'partyB');
    if (partyB) {
      form.setFieldsValue({ companyName: partyB.unitName });
    }
  };

  // 提交
  const handleSubmit = async () => {
    if (!selectedContract) {
      message.error('请选择关联合同');
      return;
    }

    const values = await form.validateFields();
    const submitData = {
      contractId: selectedContract.id,
      contractNo: selectedContract.contractNo,
      contractName: selectedContract.contractName,
      projectId: selectedContract.projectId,
      projectName: selectedContract.projectName,
      priceType: selectedContract.priceType,
      signAmount: selectedContract.amount?.signAmount || 0,
      changedAmount: selectedContract.amount?.signAmount || 0,
      availableAmount: selectedContract.amount?.signAmount || 0,
      invoiceNo: values.invoiceNo,
      invoiceDate: values.invoiceDate?.format('YYYY-MM-DD'),
      invoiceType: values.invoiceType,
      invoiceAmount: values.invoiceAmount,
      taxRate: values.taxRate,
      taxAmount: values.taxAmount,
      companyName: values.companyName,
      taxNo: values.taxNo,
      invoiceAddress: values.invoiceAddress,
      invoicePhone: values.invoicePhone,
      bankName: values.bankName,
      bankAccount: values.bankAccount,
      remark: values.remark,
    };
    await onSubmit(submitData);
  };

  return (
    <div style={{ padding: 24 }}>
      <Form form={form} layout="vertical">
        {/* 基本信息 */}
        <Card title="基本信息" style={{ marginBottom: 16 }}>
          <Row gutter={24}>
            <Col span={12}>
              <Form.Item label="关联合同" required>
                {mode === 'edit' && selectedContract ? (
                  <Input value={`${selectedContract.contractNo} - ${selectedContract.contractName}`} disabled />
                ) : (
                  <Space>
                    <Input
                      value={selectedContract ? `${selectedContract.contractNo} - ${selectedContract.contractName}` : ''}
                      placeholder="请选择关联合同"
                      readOnly
                      style={{ width: 320 }}
                    />
                    <Button icon={<SearchOutlined />} onClick={() => setContractModalOpen(true)}>选择合同</Button>
                  </Space>
                )}
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="所属项目">
                <Input value={selectedContract?.projectName || '-'} disabled />
              </Form.Item>
            </Col>
          </Row>

          {selectedContract && (
            <Row gutter={24}>
              <Col span={8}>
                <Form.Item label="价格类型">
                  <Input value={selectedContract.priceType === 'total' ? '总价' : selectedContract.priceType === 'unit' ? '单价' : '费率'} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="合同签订金额（元）">
                  <Input value={formatAmount(selectedContract.amount?.signAmount || 0)} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="变更后合同金额（元）">
                  <Input value={formatAmount(selectedContract.amount?.signAmount || 0)} disabled />
                </Form.Item>
              </Col>
            </Row>
          )}

          <Row gutter={24}>
            <Col span={8}>
              <Form.Item name="invoiceNo" label="开票申请编号">
                <Input placeholder="系统自动生成" disabled />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="invoiceDate" label="开票申请日期" rules={[{ required: true, message: '请选择日期' }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="invoiceType" label="开票类型" rules={[{ required: true, message: '请选择开票类型' }]}>
                <Select options={INVOICE_TYPE_OPTIONS} placeholder="请选择" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={24}>
            <Col span={8}>
              <Form.Item name="invoiceAmount" label="开票申请金额（元）" rules={[{ required: true, message: '请输入金额' }]}>
                <InputNumber min={0} precision={2} style={{ width: '100%' }} placeholder="请输入金额" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="taxRate" label="税率（%）">
                <InputNumber min={0} max={100} precision={2} style={{ width: '100%' }} placeholder="请输入税率" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="taxAmount" label="税额（元）">
                <InputNumber precision={2} style={{ width: '100%' }} disabled />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* 开票信息 */}
        <Card title="开票信息" style={{ marginBottom: 16 }}>
          <Row gutter={24}>
            <Col span={12}>
              <Form.Item name="companyName" label="开票公司名称" rules={[{ required: true, message: '请输入公司名称' }]}>
                <Input placeholder="请输入开票公司名称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="taxNo" label="纳税识别号">
                <Input placeholder="请输入纳税识别号" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={24}>
            <Col span={12}>
              <Form.Item name="invoiceAddress" label="开票地址">
                <Input placeholder="请输入开票地址" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="invoicePhone" label="开票电话">
                <Input placeholder="请输入开票电话" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={24}>
            <Col span={12}>
              <Form.Item name="bankName" label="开户行">
                <Input placeholder="请输入开户行" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="bankAccount" label="银行账号">
                <Input placeholder="请输入银行账号" />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* 备注 */}
        <Card title="其他信息">
          <Form.Item name="remark" label="备注">
            <Input.TextArea rows={3} placeholder="请输入备注" />
          </Form.Item>
        </Card>
      </Form>

      {/* 底部操作 */}
      <div style={{ marginTop: 24, textAlign: 'center' }}>
        <Space>
          <Button onClick={onCancel}>取消</Button>
          <Button type="primary" onClick={handleSubmit} loading={loading}>
            保存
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
