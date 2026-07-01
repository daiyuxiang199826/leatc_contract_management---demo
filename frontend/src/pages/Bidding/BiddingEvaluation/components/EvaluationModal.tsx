import { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import {
  Modal, Form, Select, Descriptions, Input, DatePicker, InputNumber, Checkbox, Button, Table, Tag,
} from 'antd';
import type { FormInstance } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { BiddingEvaluation, EvaluationResult, BiddingDocument } from '../../../../types';
import type { ModalMode } from '../shared';
import { mockUnits } from '../shared';
import {
  descriptionsStyle, defaultModalWidth,
} from '../../../../styles/listPage';

interface EvaluationModalProps {
  open: boolean;
  mode: ModalMode;
  item: BiddingEvaluation | null;
  onOk: (data: Partial<BiddingEvaluation>) => Promise<void>;
  onCancel: () => void;
  biddingDocuments: BiddingDocument[];
}

export interface EvaluationModalRef {
  formRef: FormInstance;
}

const EvaluationModal = forwardRef<EvaluationModalRef, EvaluationModalProps>(
  ({ open, mode, item, onOk, onCancel, biddingDocuments }, ref) => {
    const [formRef] = Form.useForm();
    const [results, setResults] = useState<EvaluationResult[]>([]);

    useImperativeHandle(ref, () => ({
      formRef,
    }));

    useEffect(() => {
      if (open) {
        if (item) {
          formRef.setFieldsValue({
            ...item,
            evaluationDate: item.evaluationDate ? dayjs(item.evaluationDate) : null,
          });
          setResults(item.results || []);
        } else {
          formRef.resetFields();
          setResults([]);
        }
      }
    }, [open, item, formRef]);

    const handleOk = async () => {
      try {
        const values = await formRef.validateFields();
        const selectedDoc = biddingDocuments.find(d => d.id === values.biddingDocumentId);
        const submitData = {
          ...values,
          evaluationDate: values.evaluationDate?.format('YYYY-MM-DD'),
          biddingDocumentName: selectedDoc?.documentName || '',
          results,
        };
        await onOk(submitData);
      } catch {
        // 校验失败
      }
    };

    const addResult = () => {
      setResults([
        ...results,
        {
          id: Math.random().toString(36).substring(2, 9),
          rank: results.length + 1,
          unitId: '',
          unitName: '',
          bidAmount: 0,
          isRejected: false,
        },
      ]);
    };

    const removeResult = (id: string) => {
      setResults(results.filter(r => r.id !== id));
    };

    const updateResult = (id: string, field: keyof EvaluationResult, value: unknown) => {
      setResults(results.map(r => r.id === id ? { ...r, [field]: value } : r));
    };

    const title = mode === 'create' ? '新建评标结果' : mode === 'edit' ? '编辑评标结果' : '评标结果详情';
    const isView = mode === 'view';

    return (
      <Modal
        title={title}
        open={open}
        onCancel={onCancel}
        width={defaultModalWidth}
        destroyOnHidden
        footer={
          isView
            ? <Button onClick={onCancel}>关闭</Button>
            : [
              <Button key="cancel" onClick={onCancel}>取消</Button>,
              <Button key="submit" type="primary" onClick={handleOk}>确定</Button>,
            ]
        }
      >
        <Form form={formRef} component={false}>
          <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
            <Descriptions.Item label="所属招标项目">
              {isView
                ? item?.biddingDocumentName
                : (
                  <Form.Item name="biddingDocumentId" rules={[{ required: true, message: '请选择招标项目' }]} noStyle>
                    <Select placeholder="请选择招标项目">
                      {biddingDocuments.map(d => (
                        <Select.Option key={d.id} value={d.id}>{d.documentName}</Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                )}
            </Descriptions.Item>
            <Descriptions.Item label="评标日期">
              {isView
                ? item?.evaluationDate
                : (
                  <Form.Item name="evaluationDate" rules={[{ required: true, message: '请选择评标日期' }]} noStyle>
                    <DatePicker style={{ width: '100%' }} />
                  </Form.Item>
                )}
            </Descriptions.Item>
            <Descriptions.Item label="评标委员会" span={2}>
              {isView
                ? (item?.committee || '暂无')
                : (
                  <Form.Item name="committee" noStyle>
                    <Input.TextArea rows={2} />
                  </Form.Item>
                )}
            </Descriptions.Item>
          </Descriptions>

          {!isView && (
            <>
              <div style={{ marginTop: 16, marginBottom: 8, fontWeight: 500 }}>评标结果明细</div>
              <Table
                size="small"
                dataSource={results}
                rowKey="id"
                pagination={false}
                columns={[
                  {
                    title: '排名',
                    dataIndex: 'rank',
                    width: 60,
                    render: (v, r) => (
                      <InputNumber
                        value={v}
                        min={1}
                        onChange={(val) => updateResult(r.id, 'rank', val || 1)}
                        style={{ width: '100%' }}
                      />
                    ),
                  },
                  {
                    title: '投标单位',
                    dataIndex: 'unitId',
                    width: 180,
                    render: (v, r) => (
                      <Select
                        value={v}
                        placeholder="请选择单位"
                        onChange={(val) => {
                          const unit = mockUnits.find(u => u.id === val);
                          updateResult(r.id, 'unitId', val);
                          updateResult(r.id, 'unitName', unit?.name || '');
                        }}
                        style={{ width: '100%' }}
                      >
                        {mockUnits.map(u => (
                          <Select.Option key={u.id} value={u.id}>{u.name}</Select.Option>
                        ))}
                      </Select>
                    ),
                  },
                  {
                    title: '投标报价(元)',
                    dataIndex: 'bidAmount',
                    width: 130,
                    render: (v, r) => (
                      <InputNumber
                        value={v}
                        min={0}
                        onChange={(val) => updateResult(r.id, 'bidAmount', val || 0)}
                        style={{ width: '100%' }}
                      />
                    ),
                  },
                  {
                    title: '评分',
                    dataIndex: 'score',
                    width: 80,
                    render: (v, r) => (
                      <InputNumber
                        value={v}
                        min={0}
                        max={100}
                        precision={1}
                        onChange={(val) => updateResult(r.id, 'score', val)}
                        style={{ width: '100%' }}
                      />
                    ),
                  },
                  {
                    title: '是否废标',
                    dataIndex: 'isRejected',
                    width: 80,
                    render: (v, r) => (
                      <Checkbox
                        checked={v}
                        onChange={(e) => updateResult(r.id, 'isRejected', e.target.checked)}
                      />
                    ),
                  },
                  {
                    title: '废标原因',
                    dataIndex: 'rejectReason',
                    width: 120,
                    render: (v, r) => r.isRejected
                      ? <Input value={v} onChange={(e) => updateResult(r.id, 'rejectReason', e.target.value)} />
                      : '-',
                  },
                  {
                    title: '操作',
                    width: 60,
                    render: (_, r) => (
                      <Button type="link" danger onClick={() => removeResult(r.id)}>删除</Button>
                    ),
                  },
                ]}
              />
              <Button
                type="dashed"
                icon={<PlusOutlined />}
                onClick={addResult}
                style={{ marginTop: 8, width: '100%' }}
              >
                添加评标结果
              </Button>
            </>
          )}

          {isView && (
            <>
              <div style={{ marginTop: 16, marginBottom: 8, fontWeight: 500 }}>评标结果明细</div>
              <Table
                size="small"
                dataSource={item?.results || []}
                rowKey="id"
                pagination={false}
                columns={[
                  { title: '排名', dataIndex: 'rank', width: 60 },
                  { title: '投标单位', dataIndex: 'unitName', width: 180 },
                  {
                    title: '投标报价(元)',
                    dataIndex: 'bidAmount',
                    width: 130,
                    render: (v: number) => v?.toLocaleString(),
                  },
                  { title: '评分', dataIndex: 'score', width: 80 },
                  {
                    title: '是否废标',
                    dataIndex: 'isRejected',
                    width: 80,
                    render: (v: boolean) => v ? <Tag color="red">废标</Tag> : <Tag color="green">有效</Tag>,
                  },
                  { title: '废标原因', dataIndex: 'rejectReason', width: 120 },
                ]}
              />
            </>
          )}
        </Form>
      </Modal>
    );
  },
);

EvaluationModal.displayName = 'EvaluationModal';

export default EvaluationModal;
