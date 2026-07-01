import { useState } from 'react';
import { Form, Input, Select, DatePicker, Rate, Card, Row, Col, Modal, Button, Space, Table } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { PerformanceEvaluation, Contract } from '@/types';
import { RECOMMEND_OPTIONS } from '../shared/constants';

interface EvaluationFormProps {
  form: ReturnType<typeof Form.useForm>[0];
  initialValues?: Partial<PerformanceEvaluation>;
  readonly?: boolean;
}

// Mock 合同数据
const mockContracts: Contract[] = [
  { id: '10', contractNo: 'HT2026060010', contractName: '信息化系统建设合同', projectName: '数字化转型项目', status: 'completed', amount: { signAmount: 5000000 } },
  { id: '11', contractNo: 'HT2026060011', contractName: '办公设备采购合同', projectName: '办公设备升级项目', status: 'completed', amount: { signAmount: 800000 } },
  { id: '12', contractNo: 'HT2026060012', contractName: '厂房建设工程合同', projectName: '生产基地建设项目', status: 'approved', amount: { signAmount: 12000000 } },
  { id: '13', contractNo: 'HT2026060013', contractName: '年度咨询服务合同', projectName: '管理咨询项目', status: 'completed', amount: { signAmount: 300000 } },
];

export default function EvaluationForm({ form, initialValues, readonly = false }: EvaluationFormProps) {
  const [contractModalOpen, setContractModalOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [searchKeyword, setSearchKeyword] = useState('');

  // 选择合同
  const handleSelectContract = (contract: Contract) => {
    setSelectedContract(contract);
    form.setFieldsValue({
      contractNo: contract.contractNo,
      contractName: contract.contractName,
    });
    setContractModalOpen(false);
  };

  // 筛选合同
  const filteredContracts = mockContracts.filter(c => {
    if (!searchKeyword) return true;
    const k = searchKeyword.toLowerCase();
    return c.contractNo.toLowerCase().includes(k) || c.contractName.toLowerCase().includes(k);
  });

  return (
    <>
      <Form
        form={form}
        layout="horizontal"
        className="form-compact"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        disabled={readonly}
      >
        {/* 基本信息 */}
        <Card title={<span className="section-title">基本信息</span>} size="small" style={{ marginBottom: 12 }}>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="关联合同" required>
                {readonly ? (
                  <Input value={initialValues?.contractNo ? `${initialValues.contractNo} - ${initialValues.contractName}` : ''} disabled />
                ) : (
                  <Space>
                    <Input
                      value={selectedContract ? `${selectedContract.contractNo} - ${selectedContract.contractName}` : ''}
                      placeholder="请选择"
                      readOnly
                      style={{ width: 200, cursor: 'pointer' }}
                      onClick={() => setContractModalOpen(true)}
                    />
                    <Button icon={<SearchOutlined />} onClick={() => setContractModalOpen(true)}>选择</Button>
                  </Space>
                )}
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="contractNo" label="合同编号" hidden>
                <Input />
              </Form.Item>
              <Form.Item name="contractName" label="合同名称" hidden>
                <Input />
              </Form.Item>
              <Form.Item label="评价编号">
                <Input value={initialValues?.evaluationNo || '自动生成'} readOnly />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="所属项目">
                <Input value={selectedContract?.projectName || '-'} disabled />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="evaluatedUnit" label="被评价单位" rules={[{ required: true, message: '请输入被评价单位' }]}>
                <Input placeholder="请输入被评价单位" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="evaluationDate" label="评价时间" rules={[{ required: true, message: '请选择评价时间' }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="evaluator" label="评价人" rules={[{ required: true, message: '请输入评价人' }]}>
                <Input placeholder="请输入评价人" />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* 评分信息 */}
        <Card title={<span className="section-title">评分信息</span>} size="small" style={{ marginBottom: 12 }}>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="timelinessScore" label="时效性评分" rules={[{ required: true, message: '请评分' }]}>
                <Rate />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="qualityScore" label="质量评分" rules={[{ required: true, message: '请评分' }]}>
                <Rate />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="cooperationScore" label="配合度评分" rules={[{ required: true, message: '请评分' }]}>
                <Rate />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="communicationScore" label="沟通评分" rules={[{ required: true, message: '请评分' }]}>
                <Rate />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="综合评分">
                <Rate disabled value={initialValues?.overallScore || 0} allowHalf />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="评价结果">
                <Input value={initialValues?.evaluationResult || '自动计算'} readOnly />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* 评价意见 */}
        <Card title={<span className="section-title">评价意见</span>} size="small" style={{ marginBottom: 12 }}>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="evaluationRemark"
                label="评价说明"
                labelCol={{ span: 2 }}
                wrapperCol={{ span: 22 }}
                rules={[{ required: true, message: '请输入评价说明' }]}
              >
                <Input.TextArea rows={4} placeholder="请输入评价说明" maxLength={500} showCount />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="improvementSuggestion"
                label="改进建议"
                labelCol={{ span: 2 }}
                wrapperCol={{ span: 22 }}
              >
                <Input.TextArea rows={4} placeholder="请输入改进建议" maxLength={500} showCount />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="recommendCooperation" label="推荐继续合作" rules={[{ required: true, message: '请选择' }]}>
                <Select placeholder="请选择" options={RECOMMEND_OPTIONS} />
              </Form.Item>
            </Col>
          </Row>
        </Card>
      </Form>

      {/* 选择合同弹窗 */}
      <Modal
        title="选择关联合同"
        open={contractModalOpen}
        onCancel={() => setContractModalOpen(false)}
        footer={null}
        width={800}
      >
        <div style={{ marginBottom: 16 }}>
          <Input.Search
            placeholder="搜索合同编号或名称"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            style={{ width: 300 }}
          />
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
          dataSource={filteredContracts}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Modal>
    </>
  );
}