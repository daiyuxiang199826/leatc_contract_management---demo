import { Form, Input, Select, DatePicker, Card, Row, Col } from 'antd';
import type { PerformanceIssue } from '@/types';
import { PROCESS_RESULT_OPTIONS } from '../shared/constants';

interface IssueProcessFormProps {
  form: ReturnType<typeof Form.useForm>[0];
  initialValues?: Partial<PerformanceIssue>;
  readonly?: boolean;
}

export default function IssueProcessForm({ form, initialValues, readonly = false }: IssueProcessFormProps) {
  return (
    <Form
      form={form}
      layout="horizontal"
      className="form-compact"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      disabled={readonly}
    >
      {/* 问题处理信息 */}
      <Card title={<span className="section-title">问题处理信息</span>} size="small" style={{ marginBottom: 12 }}>
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item name="handler" label="处理人">
              <Input placeholder="请输入处理人姓名" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="deadline" label="处理截止日期">
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="actualDate" label="实际完成日期">
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name="solution"
              label="处理方案"
              labelCol={{ span: 2 }}
              wrapperCol={{ span: 22 }}
            >
              <Input.TextArea
                rows={4}
                placeholder="请输入处理方案"
                maxLength={500}
                showCount
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item name="processResult" label="处理结果">
              <Select placeholder="请选择处理结果" options={PROCESS_RESULT_OPTIONS} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name="processRemark"
              label="处理说明"
              labelCol={{ span: 2 }}
              wrapperCol={{ span: 22 }}
            >
              <Input.TextArea
                rows={4}
                placeholder="请输入处理说明"
                maxLength={500}
                showCount
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </Form>
  );
}