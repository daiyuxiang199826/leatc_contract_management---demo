import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Button, Form, Input, InputNumber, DatePicker, Modal, Table, Space, App, Card, Steps, Descriptions, Tag, Upload,
} from 'antd';
import type { FormInstance } from 'antd';
import { ArrowLeftOutlined, SearchOutlined, PlusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Contract } from '../../../types';
import { useContractChangeStore } from '../../../stores/contractChangeStore';
import { PRICE_TYPE_MAP } from './shared/constants';
import { formatAmount } from './shared/columns';

// Mock 合同列表数据（实际应从 contractStore 获取）
const mockContracts: Contract[] = [
  {
    id: '1',
    contractNo: 'HT202605001',
    contractName: '智慧城市建设项目采购合同',
    contractType: '采购合同',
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
    amount: { priceType: 'total', signAmount: 5000000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    projectId: '1',
    projectName: '智慧城市建设项目',
    createdBy: 'admin',
    createdAt: '2026-05-01 10:00:00',
    updatedAt: '2026-05-01 10:00:00',
  },
  {
    id: '2',
    contractNo: 'HT202605002',
    contractName: '数据中心运维服务合同',
    contractType: '服务合同',
    paymentType: 'payment',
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
    projectId: '2',
    projectName: '数据中心升级项目',
    createdBy: 'developer',
    createdAt: '2026-05-15 09:00:00',
    updatedAt: '2026-05-15 09:00:00',
  },
  {
    id: '3',
    contractNo: 'HT202605003',
    contractName: '办公设备租赁合同',
    contractType: '租赁合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: 'test',
    department: '行政部',
    signDate: '2026-05-20',
    effectDate: '2026-05-20',
    startDate: '2026-05-20',
    endDate: '2026-11-19',
    parties: [],
    amount: { priceType: 'total', signAmount: 500000 },
    deposit: { required: false },
    contentMode: 'online',
    attachments: [],
    status: 'completed',
    projectId: '3',
    projectName: '办公环境改善项目',
    createdBy: 'test',
    createdAt: '2026-05-20 14:00:00',
    updatedAt: '2026-05-20 14:00:00',
  },
];

export default function ContractChangeCreate() {
  const navigate = useNavigate();
  const { addContractChange } = useContractChangeStore();
  const { message } = App.useApp();
  const formRef = useRef<FormInstance>(null);

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [contractModalOpen, setContractModalOpen] = useState(false);
  const [contractKeyword, setContractKeyword] = useState('');
  const [changeAmount, setChangeAmount] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 筛选合同
  const filteredContracts = mockContracts.filter((c) => {
    if (!contractKeyword) return true;
    return c.contractNo.includes(contractKeyword) || c.contractName.includes(contractKeyword);
  });

  // 计算变更后金额
  const beforeAmount = selectedContract?.amount?.signAmount || 0;
  const afterAmount = beforeAmount + changeAmount;

  // 选择合同
  const handleSelectContract = (contract: Contract) => {
    setSelectedContract(contract);
    setContractModalOpen(false);
    setCurrentStep(1);
    // 自动填充表单
    if (formRef.current) {
      formRef.current.setFieldsValue({
        contractId: contract.id,
        contractNo: contract.contractNo,
        contractName: contract.contractName,
        projectId: contract.projectId,
        projectName: contract.projectName,
        priceType: contract.priceType,
        beforeAmount: contract.amount?.signAmount || 0,
        changeDate: dayjs().format('YYYY-MM-DD'),
      });
    }
  };

  // 保存草稿
  const handleSaveDraft = async () => {
    if (!selectedContract) {
      message.warning('请先选择关联合同');
      return;
    }
    if (!formRef.current) return;
    try {
      const values = await formRef.current.validateFields();
      setIsSubmitting(true);
      await addContractChange({
        ...values,
        beforeAmount,
        changeAmount,
        afterAmount,
        createdBy: 'admin',
      });
      message.success('保存草稿成功');
      navigate('/contract/change');
    } catch {
      message.error('保存失败');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 提交审批
  const handleSubmit = async () => {
    if (!selectedContract) {
      message.warning('请先选择关联合同');
      return;
    }
    if (!formRef.current) return;
    try {
      const values = await formRef.current.validateFields();
      if (afterAmount < 0) {
        message.error('变更后合同金额不能为负数');
        return;
      }
      setIsSubmitting(true);
      await addContractChange({
        ...values,
        beforeAmount,
        changeAmount,
        afterAmount,
        status: 'pending',
        createdBy: 'admin',
      });
      message.success('提交审批成功');
      navigate('/contract/change');
    } catch {
      message.error('提交失败');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ padding: 24, background: '#fff', minHeight: 'calc(100vh - 48px)' }}>
      {/* 顶部操作栏 */}
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/change')}>返回列表</Button>
        <div style={{ fontSize: 16, fontWeight: 500 }}>新建合同变更</div>
        <div style={{ width: 100 }} />
      </div>

      {/* 步骤条 */}
      <Steps
        current={currentStep}
        items={[
          { title: '选择合同', content: '选择需变更的合同' },
          { title: '填写变更信息', content: '填写变更内容' },
          { title: '提交', content: '保存或提交审批' },
        ]}
        style={{ marginBottom: 32 }}
      />

      {/* 第一步：选择合同 */}
      {currentStep === 0 && (
        <Card title="选择关联合同" style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ marginBottom: 16 }}>
            <Button type="primary" icon={<SearchOutlined />} onClick={() => setContractModalOpen(true)}>
              选择合同
            </Button>
            <span style={{ marginLeft: 16, color: '#666' }}>
              只能选择状态为「已完成」、价格类型为「总价」的合同
            </span>
          </div>
          {selectedContract && (
            <Descriptions column={2} bordered size="small">
              <Descriptions.Item label="合同编号">{selectedContract.contractNo}</Descriptions.Item>
              <Descriptions.Item label="合同名称">{selectedContract.contractName}</Descriptions.Item>
              <Descriptions.Item label="所属项目">{selectedContract.projectName}</Descriptions.Item>
              <Descriptions.Item label="价格类型">
                <Tag color={PRICE_TYPE_MAP[selectedContract.priceType]?.color}>
                  {PRICE_TYPE_MAP[selectedContract.priceType]?.label}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="合同金额">{formatAmount(selectedContract.amount?.signAmount || 0)} 元</Descriptions.Item>
              <Descriptions.Item label="签订日期">{selectedContract.signDate}</Descriptions.Item>
            </Descriptions>
          )}
          <div style={{ marginTop: 24, textAlign: 'right' }}>
            <Button disabled={!selectedContract} type="primary" onClick={() => setCurrentStep(1)}>
              下一步
            </Button>
          </div>
        </Card>
      )}

      {/* 第二步：填写变更信息 */}
      {currentStep === 1 && (
        <Form ref={formRef} layout="vertical" style={{ maxWidth: 800, margin: '0 auto' }}>
          <Card title="基本信息" style={{ marginBottom: 24 }}>
            <Descriptions column={2} bordered size="small">
              <Descriptions.Item label="关联合同">
                {selectedContract?.contractNo} - {selectedContract?.contractName}
              </Descriptions.Item>
              <Descriptions.Item label="所属项目">{selectedContract?.projectName}</Descriptions.Item>
              <Descriptions.Item label="价格类型">
                <Tag color={PRICE_TYPE_MAP[selectedContract?.priceType || 'total']?.color}>
                  {PRICE_TYPE_MAP[selectedContract?.priceType || 'total']?.label}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="变更编号">
                <Form.Item name="changeNo" noStyle rules={[{ required: true, message: '请输入变更编号' }]}>
                  <Input placeholder="系统自动生成" style={{ width: 200 }} />
                </Form.Item>
              </Descriptions.Item>
              <Descriptions.Item label="变更申请日期">
                <Form.Item name="changeDate" noStyle rules={[{ required: true, message: '请选择变更申请日期' }]}>
                  <DatePicker style={{ width: '100%' }} />
                </Form.Item>
              </Descriptions.Item>
              <Descriptions.Item label="变更原因">
                <Form.Item name="changeReason" noStyle rules={[{ required: true, message: '请输入变更原因' }]}>
                  <Input.TextArea rows={3} placeholder="请输入变更原因" />
                </Form.Item>
              </Descriptions.Item>
            </Descriptions>
          </Card>

          <Card title="变更内容" style={{ marginBottom: 24 }}>
            <Descriptions column={2} bordered size="small">
              <Descriptions.Item label="变更前合同金额（元）">
                <span style={{ fontWeight: 500 }}>{formatAmount(beforeAmount)}</span>
              </Descriptions.Item>
              <Descriptions.Item label="本次变更金额（元）">
                <Form.Item name="changeAmountInput" noStyle rules={[{ required: true, message: '请输入本次变更金额' }]}>
                  <InputNumber
                    style={{ width: '100%' }}
                    placeholder="可正可负"
                    onChange={(val) => setChangeAmount(val || 0)}
                  />
                </Form.Item>
              </Descriptions.Item>
              <Descriptions.Item label="变更后合同金额（元）">
                <span style={{ fontWeight: 500, color: afterAmount >= 0 ? '#52c41a' : '#ff4d4f' }}>
                  {formatAmount(afterAmount)}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label="变更条款说明">
                <Form.Item name="changeClause" noStyle>
                  <Input.TextArea rows={2} placeholder="请输入变更条款说明" />
                </Form.Item>
              </Descriptions.Item>
              <Descriptions.Item label="变更后合同正文">
                <Form.Item name="content" noStyle>
                  <Input.TextArea rows={4} placeholder="请输入变更后的合同正文内容" />
                </Form.Item>
              </Descriptions.Item>
              <Descriptions.Item label="附件">
                <Upload.Dragger>
                  <p className="ant-upload-drag-icon">
                    <PlusOutlined />
                  </p>
                  <p className="ant-upload-text">点击或拖拽文件上传</p>
                </Upload.Dragger>
              </Descriptions.Item>
            </Descriptions>
          </Card>

          <div style={{ textAlign: 'center' }}>
            <Space size="large">
              <Button onClick={() => setCurrentStep(0)}>上一步</Button>
              <Button onClick={handleSaveDraft} loading={isSubmitting}>保存草稿</Button>
              <Button type="primary" onClick={handleSubmit} loading={isSubmitting}>提交审批</Button>
            </Space>
          </div>
        </Form>
      )}

      {/* 选择合同弹窗 */}
      <Modal
        title="选择关联合同"
        open={contractModalOpen}
        onCancel={() => setContractModalOpen(false)}
        footer={null}
        width={800}
      >
        <Input
          placeholder="请输入合同编号或名称搜索"
          prefix={<SearchOutlined />}
          value={contractKeyword}
          onChange={(e) => setContractKeyword(e.target.value)}
          style={{ marginBottom: 16 }}
        />
        <Table
          size="small"
          rowKey="id"
          columns={[
            { title: '合同编号', dataIndex: 'contractNo', width: 140 },
            { title: '合同名称', dataIndex: 'contractName', ellipsis: true },
            { title: '合同金额', dataIndex: ['amount', 'signAmount'], width: 120, align: 'right', render: (v: number) => formatAmount(v) },
            { title: '价格类型', dataIndex: 'priceType', width: 80, render: (t: string) => <Tag color={PRICE_TYPE_MAP[t]?.color}>{PRICE_TYPE_MAP[t]?.label}</Tag> },
            { title: '操作', width: 80, render: (_: unknown, record: Contract) => (
              <Button type="link" onClick={() => handleSelectContract(record)}>选择</Button>
            )},
          ]}
          dataSource={filteredContracts}
          pagination={false}
        />
      </Modal>
    </div>
  );
}
