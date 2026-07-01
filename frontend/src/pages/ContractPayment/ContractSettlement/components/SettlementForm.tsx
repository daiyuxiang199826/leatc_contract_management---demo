import { useEffect, useState } from 'react';
import { Form, Input, Button, Space, Card, App, Alert, Modal, Table, DatePicker, Upload, Row, Col } from 'antd';
import { SearchOutlined, UploadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Contract } from '../../../types';

interface SettlementFormProps {
  mode: 'create' | 'edit';
  initialValues?: {
    contractId: string;
    contractNo: string;
    contractName: string;
    projectId?: string;
    projectName?: string;
    priceType: string;
    accumulatedPaidAmount: number;
    settlementAmount: number;
    settlementDate: string;
    settlementDescription: string;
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
        settlementDescription: initialValues.settlementDescription,
        remark: initialValues.remark,
      });
      setSelectedContract({
        id: initialValues.contractId,
        contractNo: initialValues.contractNo,
        contractName: initialValues.contractName,
        projectId: initialValues.projectId,
        projectName: initialValues.projectName,
        priceType: initialValues.priceType as 'total' | 'unit' | 'rate',
        amount: { priceType: 'total', signAmount: initialValues.accumulatedPaidAmount },
      } as Contract);
    }
  }, [mode, initialValues, form]);

  // 检查结算金额是否小于累计付款
  useEffect(() => {
    if (selectedContract) {
      const settlementAmount = form.getFieldValue('settlementAmount') || 0;
      const accumulatedPaidAmount = initialValues?.accumulatedPaidAmount || 0;
      if (settlementAmount < accumulatedPaidAmount) {
        setAmountWarning(`结算金额（${settlementAmount.toLocaleString()}）小于累计已付款金额（${accumulatedPaidAmount.toLocaleString()}），不可提交`);
      } else {
        setAmountWarning(null);
      }
    }
  }, [selectedContract, form, initialValues]);

  // 选择合同
  const handleSelectContract = (contract: Contract) => {
    setSelectedContract(contract);
    setContractModalOpen(false);
    form.setFieldsValue({ settlementAmount: contract.amount?.signAmount || 0 });
  };

  // 提交
  const handleSubmit = async () => {
    if (!selectedContract) {
      message.error('请选择关联合同');
      return;
    }

    const values = await form.validateFields();

    // 校验结算金额
    if (values.settlementAmount < (initialValues?.accumulatedPaidAmount || 0)) {
      message.error('结算金额不能小于累计已付款金额');
      return;
    }

    const submitData = {
      contractId: selectedContract.id,
      contractNo: selectedContract.contractNo,
      contractName: selectedContract.contractName,
      projectId: selectedContract.projectId,
      projectName: selectedContract.projectName,
      priceType: selectedContract.priceType,
      accumulatedPaidAmount: initialValues?.accumulatedPaidAmount || 0,
      settlementAmount: values.settlementAmount,
      settlementDate: values.settlementDate?.format('YYYY-MM-DD'),
      settlementDescription: values.settlementDescription,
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
          <Col span={8}>
            {selectedContract ? (
              <Form.Item label="价格类型">
                <Input value={selectedContract.priceType === 'total' ? '总价合同' : selectedContract.priceType === 'unit' ? '单价合同' : '费率合同'} disabled />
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
                <Form.Item label="累计已付款金额">
                  <Input value={(initialValues?.accumulatedPaidAmount || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2 })} disabled />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="settlementAmount" label="结算金额" required rules={[{ required: true, message: '请输入结算金额' }]}>
                  <Input type="number" />
                </Form.Item>
              </Col>
            </>
          )}
        </Row>

        {selectedContract && (
          <>
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item name="settlementDate" label="结算日期" required rules={[{ required: true, message: '请选择结算日期' }]}>
                  <DatePicker style={{ width: '100%' }} />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={24}>
                <Form.Item name="settlementDescription" label="结算说明" required rules={[{ required: true, message: '请输入结算说明' }]} labelCol={{ flex: '0 0 calc(100% / 9)' }} wrapperCol={{ flex: '1' }}>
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

            {amountWarning && (
              <Alert title={amountWarning} type="error" showIcon style={{ marginTop: 8 }} />
            )}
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

export default SettlementForm;
