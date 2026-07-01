import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Button, Form, Input, InputNumber, DatePicker, Descriptions, Tag, Upload, Space, App, Card, Spin,
} from 'antd';
import type { FormInstance } from 'antd';
import { ArrowLeftOutlined, PlusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useContractChangeStore } from '../../../stores/contractChangeStore';
import { PRICE_TYPE_MAP, STATUS_MAP } from './shared/constants';
import { formatAmount } from './shared/columns';

export default function ContractChangeEdit() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentChange, isLoading, fetchContractChangeById, editContractChange, submitChange } = useContractChangeStore();
  const { message } = App.useApp();
  const formRef = useRef<FormInstance>(null);

  const [changeAmount, setChangeAmount] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      fetchContractChangeById(id);
    }
  }, [id, fetchContractChangeById]);

  useEffect(() => {
    if (currentChange && formRef.current) {
      formRef.current.setFieldsValue({
        changeNo: currentChange.changeNo,
        changeDate: dayjs(currentChange.changeDate),
        changeReason: currentChange.changeReason,
        changeAmountInput: currentChange.changeAmount,
        changeClause: currentChange.changeClause,
        content: currentChange.content,
      });
      setChangeAmount(currentChange.changeAmount);
    }
  }, [currentChange]);

  const beforeAmount = currentChange?.beforeAmount || 0;
  const afterAmount = beforeAmount + changeAmount;

  // 保存草稿
  const handleSaveDraft = async () => {
    if (!formRef.current || !id) return;
    try {
      const values = await formRef.current.validateFields();
      setIsSubmitting(true);
      await editContractChange(id, {
        changeNo: values.changeNo,
        changeDate: values.changeDate?.format('YYYY-MM-DD'),
        changeReason: values.changeReason,
        changeAmount,
        afterAmount,
        changeClause: values.changeClause,
        content: values.content,
      });
      message.success('保存成功');
      navigate('/contract/change');
    } catch {
      message.error('保存失败');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 提交审批
  const handleSubmit = async () => {
    if (!formRef.current || !id) return;
    try {
      const values = await formRef.current.validateFields();
      if (afterAmount < 0) {
        message.error('变更后合同金额不能为负数');
        return;
      }
      setIsSubmitting(true);
      await editContractChange(id, {
        changeNo: values.changeNo,
        changeDate: values.changeDate?.format('YYYY-MM-DD'),
        changeReason: values.changeReason,
        changeAmount,
        afterAmount,
        changeClause: values.changeClause,
        content: values.content,
      });
      await submitChange(id);
      message.success('提交审批成功');
      navigate('/contract/change');
    } catch {
      message.error('提交失败');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading || !currentChange) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 48px)' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ padding: 24, background: '#fff', minHeight: 'calc(100vh - 48px)' }}>
      {/* 顶部操作栏 */}
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/change')}>返回列表</Button>
        <div style={{ fontSize: 16, fontWeight: 500 }}>编辑合同变更</div>
        <div style={{ width: 100 }} />
      </div>

      <Form ref={formRef} layout="vertical" style={{ maxWidth: 800, margin: '0 auto' }}>
        <Card title="基本信息" style={{ marginBottom: 24 }}>
          <Descriptions column={2} bordered size="small">
            <Descriptions.Item label="关联合同">
              {currentChange.contractNo} - {currentChange.contractName}
            </Descriptions.Item>
            <Descriptions.Item label="所属项目">{currentChange.projectName || '-'}</Descriptions.Item>
            <Descriptions.Item label="价格类型">
              <Tag color={PRICE_TYPE_MAP[currentChange.priceType]?.color}>
                {PRICE_TYPE_MAP[currentChange.priceType]?.label}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="单据状态">
              <Tag color={STATUS_MAP[currentChange.status]?.color}>
                {STATUS_MAP[currentChange.status]?.label}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="变更编号">
              <Form.Item name="changeNo" noStyle rules={[{ required: true, message: '请输入变更编号' }]}>
                <Input placeholder="请输入变更编号" style={{ width: 200 }} />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label="变更申请日期">
              <Form.Item name="changeDate" noStyle rules={[{ required: true, message: '请选择变更申请日期' }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label="变更原因" span={2}>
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
            <Descriptions.Item label="变更后合同正文" span={2}>
              <Form.Item name="content" noStyle>
                <Input.TextArea rows={4} placeholder="请输入变更后的合同正文内容" />
              </Form.Item>
            </Descriptions.Item>
            <Descriptions.Item label="附件" span={2}>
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
            <Button onClick={() => navigate('/contract/change')}>取消</Button>
            <Button onClick={handleSaveDraft} loading={isSubmitting}>保存草稿</Button>
            <Button type="primary" onClick={handleSubmit} loading={isSubmitting}>提交审批</Button>
          </Space>
        </div>
      </Form>
    </div>
  );
}
