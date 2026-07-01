import { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import {
  Modal, Form, Descriptions, Input, Select, InputNumber, DatePicker, Checkbox, Button, Table,
} from 'antd';
import type { FormInstance } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { BiddingDocument, QualificationCondition, ContractTerm } from '../../../../types';
import type { ModalMode } from '../shared';
import {
  BIDDING_METHOD_OPTIONS, PROCUREMENT_TYPE_OPTIONS, QUALIFICATION_TYPE_OPTIONS, mockProjects,
} from '../shared';
import { descriptionsStyle, defaultModalWidth } from '../../../../styles/listPage';

interface DocumentModalProps {
  open: boolean;
  mode: ModalMode;
  item: BiddingDocument | null;
  onOk: (data: Partial<BiddingDocument>) => Promise<void>;
  onCancel: () => void;
}

export interface DocumentModalRef {
  formRef: FormInstance | null;
}

const DocumentModal = forwardRef<DocumentModalRef, DocumentModalProps>(({
  open, mode, item, onOk, onCancel,
}, ref) => {
  const [form] = Form.useForm();
  const [qualifications, setQualifications] = useState<QualificationCondition[]>([]);
  const [contractTerms, setContractTerms] = useState<ContractTerm[]>([]);

  useImperativeHandle(ref, () => ({
    formRef: form,
  }));

  useEffect(() => {
    if (open) {
      if (item) {
        form.setFieldsValue({
          ...item,
          openDate: item.openDate ? dayjs(item.openDate) : null,
          deadline: item.deadline ? dayjs(item.deadline.replace(' ', 'T')) : null,
          depositDeadline: item.depositDeadline ? dayjs(item.depositDeadline) : null,
        });
        setQualifications(item.qualifications || []);
        setContractTerms(item.contractTerms || []);
      } else {
        form.resetFields();
        setQualifications([]);
        setContractTerms([]);
      }
    }
  }, [open, item, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const submitData = {
        ...values,
        openDate: values.openDate?.format('YYYY-MM-DD'),
        deadline: values.deadline?.format('YYYY-MM-DD HH:mm'),
        depositDeadline: values.depositDeadline?.format('YYYY-MM-DD'),
        qualifications,
        contractTerms,
      };
      await onOk(submitData);
    } catch { /* 校验失败 */ }
  };

  const addQualification = () => {
    setQualifications([...qualifications, { id: Math.random().toString(36).substring(2, 9), type: '资质要求', description: '' }]);
  };

  const removeQualification = (id: string) => {
    setQualifications(qualifications.filter(q => q.id !== id));
  };

  const updateQualification = (id: string, field: 'type' | 'description', value: string) => {
    setQualifications(qualifications.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  const addContractTerm = () => {
    setContractTerms([...contractTerms, { id: Math.random().toString(36).substring(2, 9), name: '', content: '' }]);
  };

  const removeContractTerm = (id: string) => {
    setContractTerms(contractTerms.filter(t => t.id !== id));
  };

  const updateContractTerm = (id: string, field: 'name' | 'content', value: string) => {
    setContractTerms(contractTerms.map(t => t.id === id ? { ...t, [field]: value } : t));
  };

  const title = mode === 'create' ? '新建招标文件' : mode === 'edit' ? '编辑招标文件' : '招标文件详情';
  const isView = mode === 'view';

  return (
    <Modal
      title={title}
      open={open}
      onCancel={onCancel}
      width={defaultModalWidth}
      destroyOnHidden
      footer={isView ? <Button onClick={onCancel}>关闭</Button> : [
        <Button key="cancel" onClick={onCancel}>取消</Button>,
        <Button key="submit" type="primary" onClick={handleOk}>确定</Button>,
      ]}
    >
      <Form form={form} component={false}>
        <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
          <Descriptions.Item label="招标文件名称">
            {isView ? item?.documentName : <Form.Item name="documentName" rules={[{ required: true, message: '请输入招标文件名称' }]} noStyle><Input /></Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="招标文件编号">
            {isView ? item?.documentNo : <Form.Item name="documentNo" noStyle><Input /></Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="所属项目">
            {isView ? item?.projectName : <Form.Item name="projectId" rules={[{ required: true, message: '请选择所属项目' }]} noStyle>
              <Select placeholder="请选择项目" style={{ width: '100%' }}>
                {mockProjects.map(p => <Select.Option key={p.id} value={p.id}>{p.name}</Select.Option>)}
              </Select>
            </Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="招标方式">
            {isView ? item?.biddingMethod : <Form.Item name="biddingMethod" rules={[{ required: true, message: '请选择招标方式' }]} noStyle>
              <Select options={BIDDING_METHOD_OPTIONS} style={{ width: '100%' }} />
            </Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="采购类型">
            {isView ? item?.procurementType : <Form.Item name="procurementType" rules={[{ required: true, message: '请选择采购类型' }]} noStyle>
              <Select options={PROCUREMENT_TYPE_OPTIONS} style={{ width: '100%' }} />
            </Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="有无投标保证金">
            {isView ? (item?.hasDeposit ? '有' : '无') : <Form.Item name="hasDeposit" valuePropName="checked" noStyle><Checkbox>有</Checkbox></Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="投标保证金金额">
            {isView ? item?.depositAmount?.toLocaleString() : <Form.Item name="depositAmount" noStyle><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="保证金缴纳截止日">
            {isView ? item?.depositDeadline : <Form.Item name="depositDeadline" noStyle><DatePicker style={{ width: '100%' }} /></Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="开标日期">
            {isView ? item?.openDate : <Form.Item name="openDate" rules={[{ required: true, message: '请选择开标日期' }]} noStyle><DatePicker style={{ width: '100%' }} /></Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="投标截止日期">
            {isView ? item?.deadline : <Form.Item name="deadline" rules={[{ required: true, message: '请选择投标截止日期' }]} noStyle><DatePicker showTime style={{ width: '100%' }} /></Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="招标预算金额">
            {isView ? item?.budgetAmount?.toLocaleString() : <Form.Item name="budgetAmount" noStyle><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>}
          </Descriptions.Item>
          <Descriptions.Item label="创建时间">
            {isView ? item?.createdAt : '-'}
          </Descriptions.Item>
          <Descriptions.Item label="招标摘要说明" span={2}>
            {isView ? (item?.summary || '暂无') : <Form.Item name="summary" noStyle><Input.TextArea rows={2} /></Form.Item>}
          </Descriptions.Item>
        </Descriptions>

        {!isView && (
          <>
            <div style={{ marginTop: 16, marginBottom: 8, fontWeight: 500 }}>投标人资格条件</div>
            <Table size="small" dataSource={qualifications} rowKey="id" pagination={false}
              columns={[
                { title: '序号', width: 60, render: (_, __, i) => i + 1 },
                { title: '条件类型', dataIndex: 'type', width: 120, render: (v, r) => <Select value={v} options={QUALIFICATION_TYPE_OPTIONS} onChange={(val) => updateQualification(r.id, 'type', val)} style={{ width: '100%' }} /> },
                { title: '条件描述', dataIndex: 'description', render: (v, r) => <Input.TextArea value={v} rows={1} onChange={(e) => updateQualification(r.id, 'description', e.target.value)} /> },
                { title: '操作', width: 60, render: (_, r) => <Button type="link" danger onClick={() => removeQualification(r.id)}>删除</Button> },
              ]}
            />
            <Button type="dashed" icon={<PlusOutlined />} onClick={addQualification} style={{ marginTop: 8, width: '100%' }}>添加资格条件</Button>

            <div style={{ marginTop: 16, marginBottom: 8, fontWeight: 500 }}>合同条款明细</div>
            <Table size="small" dataSource={contractTerms} rowKey="id" pagination={false}
              columns={[
                { title: '序号', width: 60, render: (_, __, i) => i + 1 },
                { title: '条款名称', dataIndex: 'name', width: 150, render: (v, r) => <Input value={v} onChange={(e) => updateContractTerm(r.id, 'name', e.target.value)} /> },
                { title: '条款内容', dataIndex: 'content', render: (v, r) => <Input.TextArea value={v} rows={1} onChange={(e) => updateContractTerm(r.id, 'content', e.target.value)} /> },
                { title: '操作', width: 60, render: (_, r) => <Button type="link" danger onClick={() => removeContractTerm(r.id)}>删除</Button> },
              ]}
            />
            <Button type="dashed" icon={<PlusOutlined />} onClick={addContractTerm} style={{ marginTop: 8, width: '100%' }}>添加合同条款</Button>
          </>
        )}

        {isView && (
          <>
            <div style={{ marginTop: 16, marginBottom: 8, fontWeight: 500 }}>投标人资格条件</div>
            <Table size="small" dataSource={item?.qualifications || []} rowKey="id" pagination={false}
              columns={[
                { title: '序号', width: 60, render: (_, __, i) => i + 1 },
                { title: '条件类型', dataIndex: 'type', width: 120 },
                { title: '条件描述', dataIndex: 'description' },
              ]}
            />
            <div style={{ marginTop: 16, marginBottom: 8, fontWeight: 500 }}>合同条款明细</div>
            <Table size="small" dataSource={item?.contractTerms || []} rowKey="id" pagination={false}
              columns={[
                { title: '序号', width: 60, render: (_, __, i) => i + 1 },
                { title: '条款名称', dataIndex: 'name', width: 150 },
                { title: '条款内容', dataIndex: 'content' },
              ]}
            />
          </>
        )}
      </Form>
    </Modal>
  );
});

DocumentModal.displayName = 'DocumentModal';

export default DocumentModal;
