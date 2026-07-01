import { useEffect, useState } from 'react';
import { Form, Input, Button, Space, Card, App, Alert, Modal, Table, DatePicker, Upload, Row, Col } from 'antd';
import { SearchOutlined, UploadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Contract, PaymentPlanDetail } from '../../../types';
import PaymentPayeeTable from './PaymentPayeeTable';
import type { PaymentPayee } from '../../../types';

interface ContractPaymentFormProps {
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
    accumulatedPaid: number;
    applicationDate: string;
    purposeDescription: string;
    planPeriods?: number[];
    payees: PaymentPayee[];
    remark?: string;
  };
  onSubmit: (values: unknown) => Promise<void>;
}

// Mock 合同列表（付款合同）
const mockContracts: Contract[] = [
  {
    id: '10',
    contractNo: 'HT202605010',
    contractName: '服务器设备采购合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    paymentType: 'payment',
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
    amount: { priceType: 'total', signAmount: 8000000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2026-05-01',
    updatedAt: '2026-05-01',
  },
  {
    id: '11',
    contractNo: 'HT202605011',
    contractName: '软件开发服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: 'developer',
    department: '研发部',
    signDate: '2026-05-15',
    effectDate: '2026-05-15',
    startDate: '2026-05-15',
    endDate: '2027-05-14',
    parties: [],
    amount: { priceType: 'total', signAmount: 6000000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    createdBy: 'developer',
    createdAt: '2026-05-15',
    updatedAt: '2026-05-15',
  },
];

// Mock 付款计划明细
const mockPlanDetails: PaymentPlanDetail[] = [
  { id: '1-1', period: 1, milestone: '签订合同后', planAmount: 2550000, planDate: '2026-07-01', paidAmount: 2550000, paymentStatus: 'paid' },
  { id: '1-2', period: 2, milestone: '设备到货验收', planAmount: 4250000, planDate: '2026-09-01', paidAmount: 2000000, paymentStatus: 'paying' },
  { id: '1-3', period: 3, milestone: '验收合格后', planAmount: 1700000, planDate: '2026-12-01', paidAmount: 0, paymentStatus: 'pending' },
];

function ContractPaymentForm({ mode, initialValues, onSubmit }: ContractPaymentFormProps) {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const [contractModalOpen, setContractModalOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [payees, setPayees] = useState<PaymentPayee[]>(initialValues?.payees || []);
  const [amountWarning, setAmountWarning] = useState<string | null>(null);
  const [selectedPlanPeriods, setSelectedPlanPeriods] = useState<number[]>(initialValues?.planPeriods || []);

  // 初始化表单
  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      form.setFieldsValue({
        applicationDate: initialValues.applicationDate ? dayjs(initialValues.applicationDate) : null,
        purposeDescription: initialValues.purposeDescription,
        remark: initialValues.remark,
      });
      setPayees(initialValues.payees);
      setSelectedContract({
        id: initialValues.contractId,
        contractNo: initialValues.contractNo,
        contractName: initialValues.contractName,
        projectId: initialValues.projectId,
        projectName: initialValues.projectName,
        priceType: initialValues.priceType as 'total' | 'unit' | 'rate',
        amount: { priceType: 'total', signAmount: initialValues.signAmount },
      } as Contract);
    }
  }, [mode, initialValues, form]);

  // 检查金额是否超限
  useEffect(() => {
    if (selectedContract && payees.length > 0) {
      const totalPay = payees.reduce((sum, p) => sum + p.payAmount, 0);
      const changedAmount = selectedContract.amount?.signAmount || 0;
      const accumulatedPaid = initialValues?.accumulatedPaid || 0;
      if (accumulatedPaid + totalPay > changedAmount) {
        setAmountWarning(`本次支付后累计金额（${(accumulatedPaid + totalPay).toLocaleString()}）将超过变更后合同金额（${changedAmount.toLocaleString()}）`);
      } else {
        setAmountWarning(null);
      }
    }
  }, [selectedContract, payees, initialValues]);

  // 选择合同
  const handleSelectContract = (contract: Contract) => {
    setSelectedContract(contract);
    setContractModalOpen(false);
    setPayees([]);
    setSelectedPlanPeriods([]);
  };

  // 选择付款计划期数
  const handleSelectPlanPeriod = (period: number, checked: boolean) => {
    if (checked) {
      setSelectedPlanPeriods([...selectedPlanPeriods, period]);
    } else {
      setSelectedPlanPeriods(selectedPlanPeriods.filter(p => p !== period));
    }
  };

  // 提交
  const handleSubmit = async () => {
    if (!selectedContract) {
      message.error('请选择关联合同');
      return;
    }
    if (payees.length === 0) {
      message.error('请添加收款方明细');
      return;
    }
    // 校验收款方
    const invalidPayee = payees.find(p => !p.payeeName || !p.accountName || !p.bankName || !p.bankAccount || !p.payAmount);
    if (invalidPayee) {
      message.error('请完善收款方明细的所有必填项');
      return;
    }

    const values = await form.validateFields();
    const totalPayAmount = payees.reduce((sum, p) => sum + p.payAmount, 0);
    const submitData = {
      contractId: selectedContract.id,
      contractNo: selectedContract.contractNo,
      contractName: selectedContract.contractName,
      projectId: selectedContract.projectId,
      projectName: selectedContract.projectName,
      priceType: selectedContract.priceType,
      signAmount: selectedContract.amount?.signAmount || 0,
      changedAmount: selectedContract.amount?.signAmount || 0,
      accumulatedPaid: initialValues?.accumulatedPaid || 0,
      applicationDate: values.applicationDate?.format('YYYY-MM-DD'),
      purposeDescription: values.purposeDescription,
      planPeriods: selectedPlanPeriods,
      payees,
      totalPayAmount,
      remark: values.remark,
    };
    await onSubmit(submitData);
  };

  return (
    <Form
      id="contract-payment-form"
      form={form}
      layout="horizontal"
      className="form-compact"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      onFinish={handleSubmit}
    >
      {/* 基本信息 */}
      <Card title={<span className="section-title">基本信息</span>} size="small" style={{ marginBottom: 12 }}>
        <Row gutter={16}>
          <Col span={16}>
            <Form.Item label="关联合同" required labelCol={{ flex: '0 0 calc(100% / 6)' }} wrapperCol={{ flex: '1' }}>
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
          <Col span={8}>
            {selectedContract ? (
              <Form.Item label="本期累计已支付">
                <Input value={(initialValues?.accumulatedPaid || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2 })} disabled />
              </Form.Item>
            ) : (
              <Form.Item label="价格类型">
                <Input value="-" disabled />
              </Form.Item>
            )}
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={8}>
            {selectedContract ? (
              <Form.Item label="所属项目">
                <Input value={selectedContract.projectName || '-'} disabled />
              </Form.Item>
            ) : (
              <Form.Item label="所属项目">
                <Input value="-" disabled />
              </Form.Item>
            )}
          </Col>
          {selectedContract && (
            <>
              <Col span={8}>
                <Form.Item label="合同签订金额">
                  <Input value={(selectedContract.amount?.signAmount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2 })} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="变更后合同金额">
                  <Input value={(selectedContract.amount?.signAmount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2 })} disabled />
                </Form.Item>
              </Col>
            </>
          )}
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item name="applicationDate" label="申请日期" required>
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item name="purposeDescription" label="付款用途说明" required labelCol={{ flex: '0 0 calc(100% / 9)' }} wrapperCol={{ flex: '1' }}>
              <Input.TextArea rows={3} placeholder="请输入付款用途说明" />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* 关联付款计划明细 */}
      {selectedContract && (
        <Card title={<span className="section-title">关联付款计划明细（可选）</span>} size="small" style={{ marginBottom: 12 }}>
          <Table
            columns={[
              { title: '期数', dataIndex: 'period', key: 'period', width: 80, render: (p: number) => `第${p}期` },
              { title: '付款节点/里程碑', dataIndex: 'milestone', key: 'milestone', width: 150 },
              { title: '计划付款金额（元）', dataIndex: 'planAmount', key: 'planAmount', width: 150, align: 'right', render: (v: number) => v.toLocaleString() },
              { title: '计划付款日期', dataIndex: 'planDate', key: 'planDate', width: 120 },
              {
                title: '选择',
                key: 'select',
                width: 80,
                render: (_: unknown, record: PaymentPlanDetail) => (
                  <input
                    type="checkbox"
                    checked={selectedPlanPeriods.includes(record.period)}
                    onChange={(e) => handleSelectPlanPeriod(record.period, e.target.checked)}
                  />
                ),
              },
            ]}
            dataSource={mockPlanDetails}
            rowKey="id"
            pagination={false}
            size="small"
          />
        </Card>
      )}

      {/* 收款方明细 */}
      <Card title={<span className="section-title">收款方明细</span>} size="small" style={{ marginBottom: 12 }}>
        {amountWarning && (
          <Alert title={amountWarning} type="warning" showIcon style={{ marginBottom: 16 }} />
        )}
        <PaymentPayeeTable value={payees} onChange={setPayees} />
      </Card>

      {/* 附件与备注 */}
      <Card title={<span className="section-title">附件与备注</span>} size="small">
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item name="attachments" label="附件" labelCol={{ flex: '0 0 calc(100% / 9)' }} wrapperCol={{ flex: '1' }} valuePropName="fileList">
              <Upload beforeUpload={() => false} maxCount={5}>
                <Button icon={<UploadOutlined />}>点击上传</Button>
              </Upload>
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item name="remark" label="备注" labelCol={{ flex: '0 0 calc(100% / 9)' }} wrapperCol={{ flex: '1' }}>
              <Input.TextArea rows={2} placeholder="请输入备注" />
            </Form.Item>
          </Col>
        </Row>
      </Card>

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
          dataSource={mockContracts.filter(c => c.paymentType === 'payment' && c.status === 'completed')}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Modal>
    </Form>
  );
}

export default ContractPaymentForm;
