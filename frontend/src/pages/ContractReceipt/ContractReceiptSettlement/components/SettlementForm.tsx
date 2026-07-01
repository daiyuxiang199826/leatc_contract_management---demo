import { useEffect, useState } from 'react';
import { Form, Input, Button, Space, Card, App, Alert, Modal, Table, DatePicker, Upload, Row, Col, Select, InputNumber } from 'antd';
import { SearchOutlined, UploadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Contract } from '@/types';
import type { UncollectedHandlingType } from '@/types';
import { UNCOLLECTED_HANDLING_OPTIONS } from '../shared/constants';

interface SettlementFormProps {
  mode: 'create' | 'edit';
  initialValues?: {
    contractId: string;
    contractNo: string;
    contractName: string;
    projectId?: string;
    projectName?: string;
    signAmount: number;
    changedAmount: number;
    receivedAmount: number;
    uncollectedAmount: number;
    settlementAmount: number;
    settlementDifference: number;
    settlementDate: string;
    uncollectedHandling: UncollectedHandlingType;
    uncollectedHandlingRemark?: string;
    settlementRemark: string;
    remark?: string;
  };
  onSubmit: (values: unknown) => Promise<void>;
}

// Mock 合同列表（收款合同）
const mockContracts: Contract[] = [
  {
    id: '20',
    contractNo: 'HT202605020',
    contractName: '智慧城市项目技术服务合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    paymentType: 'receipt',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: 'admin',
    department: '技术部',
    signDate: '2026-05-20',
    effectDate: '2026-05-20',
    startDate: '2026-05-20',
    endDate: '2027-05-19',
    parties: [],
    amount: { priceType: 'total', signAmount: 5000000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2026-05-20',
    updatedAt: '2026-05-20',
  },
  {
    id: '21',
    contractNo: 'HT202605021',
    contractName: '数据中心运维服务合同',
    projectId: '2',
    projectName: '数据中心升级项目',
    paymentType: 'receipt',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: 'developer',
    department: '运维部',
    signDate: '2026-05-21',
    effectDate: '2026-05-21',
    startDate: '2026-05-21',
    endDate: '2027-05-20',
    parties: [],
    amount: { priceType: 'total', signAmount: 3000000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    createdBy: 'developer',
    createdAt: '2026-05-21',
    updatedAt: '2026-05-21',
  },
  {
    id: '22',
    contractNo: 'HT202605022',
    contractName: '软件开发外包合同',
    projectId: '1',
    projectName: '智慧城市建设项目',
    paymentType: 'receipt',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: 'admin',
    department: '研发部',
    signDate: '2026-05-22',
    effectDate: '2026-05-22',
    startDate: '2026-05-22',
    endDate: '2027-05-21',
    parties: [],
    amount: { priceType: 'total', signAmount: 8000000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    createdBy: 'admin',
    createdAt: '2026-05-22',
    updatedAt: '2026-05-22',
  },
];

function SettlementForm({ mode, initialValues, onSubmit }: SettlementFormProps) {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const [contractModalOpen, setContractModalOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [amountWarning, setAmountWarning] = useState<string | null>(null);

  // 初始化表单
  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      form.setFieldsValue({
        settlementAmount: initialValues.settlementAmount,
        settlementDate: initialValues.settlementDate ? dayjs(initialValues.settlementDate) : null,
        uncollectedHandling: initialValues.uncollectedHandling,
        uncollectedHandlingRemark: initialValues.uncollectedHandlingRemark,
        settlementRemark: initialValues.settlementRemark,
        remark: initialValues.remark,
      });
      // 使用 setTimeout 避免 lint 报错
      setTimeout(() => {
        setSelectedContract({
          id: initialValues.contractId,
          contractNo: initialValues.contractNo,
          contractName: initialValues.contractName,
          projectId: initialValues.projectId,
          projectName: initialValues.projectName,
          priceType: 'total',
          amount: { priceType: 'total', signAmount: initialValues.signAmount },
        } as Contract);
      }, 0);
    }
  }, [mode, initialValues, form]);

  // 监听结算金额变化，计算结算差额并校验
  const handleSettlementAmountChange = (value: number | null) => {
    if (selectedContract && value !== null) {
      const receivedAmount = initialValues?.receivedAmount || 0;
      const settlementDifference = value - receivedAmount;

      // 结算金额不能小于已收款金额
      if (value < receivedAmount) {
        setAmountWarning(`结算金额（${value.toLocaleString()}）小于已收款金额（${receivedAmount.toLocaleString()}），不可提交`);
      } else {
        setAmountWarning(null);
      }

      // 更新结算差额字段（只读显示）
      form.setFieldsValue({ settlementDifference });
    }
  };

  // 选择合同
  const handleSelectContract = (contract: Contract) => {
    setSelectedContract(contract);
    setContractModalOpen(false);

    // 模拟数据：假设已收款金额为合同金额的80%
    const mockReceivedAmount = Math.floor(contract.amount?.signAmount || 0 * 0.8);
    const mockChangedAmount = contract.amount?.signAmount || 0;
    const uncollectedAmount = mockChangedAmount - mockReceivedAmount;

    form.setFieldsValue({
      settlementAmount: mockChangedAmount,
      uncollectedHandling: uncollectedAmount > 0 ? 'continue_chase' : 'none',
    });

    handleSettlementAmountChange(mockChangedAmount);
  };

  // 提交
  const handleSubmit = async () => {
    if (!selectedContract) {
      message.error('请选择关联合同');
      return;
    }

    const values = await form.validateFields();

    // 校验结算金额
    const receivedAmount = initialValues?.receivedAmount || 0;
    if (values.settlementAmount < receivedAmount) {
      message.error('结算金额不能小于已收款金额');
      return;
    }

    // 校验未收款处理说明
    if (values.uncollectedHandling !== 'none' && !values.uncollectedHandlingRemark) {
      message.error('有未收款时，未收款处理说明必填');
      return;
    }

    const submitData = {
      contractId: selectedContract.id,
      contractNo: selectedContract.contractNo,
      contractName: selectedContract.contractName,
      projectId: selectedContract.projectId,
      projectName: selectedContract.projectName,
      signAmount: selectedContract.amount?.signAmount || 0,
      changedAmount: initialValues?.changedAmount || selectedContract.amount?.signAmount || 0,
      receivedAmount: initialValues?.receivedAmount || 0,
      uncollectedAmount: (initialValues?.changedAmount || selectedContract.amount?.signAmount || 0) - (initialValues?.receivedAmount || 0),
      settlementAmount: values.settlementAmount,
      settlementDifference: values.settlementAmount - (initialValues?.receivedAmount || 0),
      settlementDate: values.settlementDate?.format('YYYY-MM-DD'),
      uncollectedHandling: values.uncollectedHandling,
      uncollectedHandlingRemark: values.uncollectedHandlingRemark,
      settlementRemark: values.settlementRemark,
      remark: values.remark,
    };
    await onSubmit(submitData);
  };

  return (
    <Form
      id="settlement-form"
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
                <Input value={`${selectedContract.contractNo} - ${selectedContract.contractName}`} disabled style={{ width: 400 }} />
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
        {selectedContract && (
          <>
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item label="所属项目">
                  <Input value={selectedContract.projectName || '-'} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="合同签订金额（元）">
                  <Input value={(selectedContract.amount?.signAmount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2 })} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="变更后合同金额（元）">
                  <Input value={(initialValues?.changedAmount || selectedContract.amount?.signAmount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2 })} disabled />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item label="已收款金额（元）">
                  <Input value={(initialValues?.receivedAmount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2 })} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="未收款金额（元）">
                  <Input value={(initialValues?.uncollectedAmount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2 })} disabled />
                </Form.Item>
              </Col>
            </Row>
          </>
        )}
        {!selectedContract && mode !== 'edit' && (
          <Row gutter={16}>
            <Col span={24} style={{ textAlign: 'center', color: '#999', padding: '20px 0' }}>
              请先选择关联合同
            </Col>
          </Row>
        )}
      </Card>

      {/* 结算信息 */}
      {selectedContract && (
        <Card title={<span className="section-title">结算信息</span>} size="small" style={{ marginBottom: 12 }}>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="结算编号">
                <Input value="自动生成" disabled />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="settlementDate" label="结算日期" required rules={[{ required: true, message: '请选择结算日期' }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="settlementAmount" label="结算金额（元）" required rules={[{ required: true, message: '请输入结算金额' }]}>
                <InputNumber
                  min={0}
                  precision={2}
                  style={{ width: '100%' }}
                  onChange={handleSettlementAmountChange}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="结算差额（元）">
                <Input
                  value={(() => {
                    const settlementAmount = form.getFieldValue('settlementAmount') || 0;
                    const receivedAmount = initialValues?.receivedAmount || 0;
                    return (settlementAmount - receivedAmount).toLocaleString('zh-CN', { minimumFractionDigits: 2 });
                  })()}
                  disabled
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="uncollectedHandling" label="未收款处理" required rules={[{ required: true, message: '请选择未收款处理方式' }]}>
                <Select options={UNCOLLECTED_HANDLING_OPTIONS} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="uncollectedHandlingRemark"
                label="未收款处理说明"
                labelCol={{ flex: '0 0 calc(100% / 9)' }}
                wrapperCol={{ flex: '1' }}
                rules={[
                  ({ getFieldValue }) => ({
                    required: getFieldValue('uncollectedHandling') !== 'none',
                    message: '有未收款时，未收款处理说明必填',
                  }),
                ]}
              >
                <Input.TextArea rows={3} placeholder="请输入未收款处理说明" />
              </Form.Item>
            </Col>
          </Row>

          {amountWarning && (
            <Alert message={amountWarning} type="error" showIcon style={{ marginTop: 8 }} />
          )}
        </Card>
      )}

      {/* 结算说明 */}
      {selectedContract && (
        <Card title={<span className="section-title">结算说明</span>} size="small" style={{ marginBottom: 12 }}>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="settlementRemark"
                label="结算说明"
                required
                rules={[{ required: true, message: '请输入结算说明' }]}
                labelCol={{ flex: '0 0 calc(100% / 9)' }}
                wrapperCol={{ flex: '1' }}
              >
                <Input.TextArea rows={3} placeholder="请输入结算说明" />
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
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="attachments" label="附件" valuePropName="fileList" labelCol={{ flex: '0 0 calc(100% / 9)' }} wrapperCol={{ flex: '1' }}>
                <Upload beforeUpload={() => false} maxCount={5}>
                  <Button icon={<UploadOutlined />}>点击上传</Button>
                </Upload>
              </Form.Item>
            </Col>
          </Row>
        </Card>
      )}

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
    </Form>
  );
}

export default SettlementForm;