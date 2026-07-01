import { Form, Input, Select, DatePicker, InputNumber, Upload, Button, Card, Row, Col } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { PerformanceIssue } from '@/types';
import {
  ISSUE_TYPE_OPTIONS,
  ISSUE_SEVERITY_OPTIONS,
  RESPONSIBILITY_OPTIONS,
} from '../shared/constants';

interface IssueFormProps {
  form: ReturnType<typeof Form.useForm>[0];
  initialValues?: Partial<PerformanceIssue>;
  readonly?: boolean;
}

export default function IssueForm({ form, initialValues, readonly = false }: IssueFormProps) {
  return (
    <Form
      form={form}
      layout="horizontal"
      className="form-compact"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      disabled={readonly}
    >
      {/* 问题基本信息 */}
      <Card title={<span className="section-title">问题基本信息</span>} size="small" style={{ marginBottom: 12 }}>
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="contractNo"
              label="关联合同"
              rules={[{ required: true, message: '请选择关联合同' }]}
            >
              <Input placeholder="请选择关联合同" readOnly />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="contractName" label="合同名称">
              <Input readOnly />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item label="问题编号">
              <Input value={initialValues?.issueNo || '自动生成'} readOnly />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="issueType"
              label="问题类型"
              rules={[{ required: true, message: '请选择问题类型' }]}
            >
              <Select placeholder="请选择问题类型" options={ISSUE_TYPE_OPTIONS} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="issueTitle"
              label="问题标题"
              rules={[{ required: true, message: '请输入问题标题' }]}
            >
              <Input placeholder="请输入问题标题" maxLength={100} showCount />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="issueDate"
              label="发生日期"
              rules={[{ required: true, message: '请选择发生日期' }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="severity"
              label="问题严重程度"
              rules={[{ required: true, message: '请选择问题严重程度' }]}
            >
              <Select placeholder="请选择问题严重程度" options={ISSUE_SEVERITY_OPTIONS} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="responsibility"
              label="责任方"
              rules={[{ required: true, message: '请选择责任方' }]}
            >
              <Select placeholder="请选择责任方" options={RESPONSIBILITY_OPTIONS} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="estimatedImpact" label="预计影响金额（元）">
              <InputNumber
                min={0}
                precision={2}
                style={{ width: '100%' }}
                placeholder="请输入预计影响金额"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name="description"
              label="问题描述"
              labelCol={{ span: 2 }}
              wrapperCol={{ span: 22 }}
              rules={[{ required: true, message: '请输入问题描述' }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="请详细描述问题情况"
                maxLength={500}
                showCount
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name="attachments"
              label="附件"
              labelCol={{ span: 2 }}
              wrapperCol={{ span: 22 }}
            >
              <Upload
                listType="picture-card"
                fileList={[]}
                beforeUpload={() => false}
              >
                <button style={{ border: 0, background: 'none' }} type="button">
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>上传</div>
                </button>
              </Upload>
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </Form>
  );
}