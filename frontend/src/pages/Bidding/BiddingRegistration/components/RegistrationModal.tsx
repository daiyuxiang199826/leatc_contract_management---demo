import { useState, useEffect, forwardRef, useCallback, useMemo } from 'react';
import {
  Modal, Form, Select, Descriptions, Table, Button, DatePicker, InputNumber, App,
} from 'antd';
import type { FormInstance } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { BiddingRegistration, RegistrationUnit } from '../../../../types';
import type { ModalMode } from '../shared';
import {
  mockUnits, SUBMIT_METHOD_OPTIONS, PAYMENT_FORM_OPTIONS,
} from '../shared/constants';
import {
  descriptionsStyle, defaultModalWidth,
} from '../../../../styles/listPage';

// 简化版招标文件类型（用于报名管理弹窗）
interface SimpleBiddingDocument {
  id: string;
  documentName: string;
  projectName: string;
  hasDeposit: boolean;
}

interface RegistrationModalProps {
  open: boolean;
  mode: ModalMode;
  item: BiddingRegistration | null;
  onOk: (units: RegistrationUnit[], biddingDocumentId: string) => Promise<void>;
  onCancel: () => void;
  biddingDocuments: SimpleBiddingDocument[];
}

const RegistrationModal = forwardRef<FormInstance, RegistrationModalProps>(
  ({ open, mode, item, onOk, onCancel, biddingDocuments }, ref) => {
    const { message } = App.useApp();
    const [form] = Form.useForm();
    const [units, setUnits] = useState<RegistrationUnit[]>([]);
    const [selectedBiddingDoc, setSelectedBiddingDoc] = useState<SimpleBiddingDocument | null>(null);
    const [internalRef, setInternalRef] = useState<FormInstance | null>(null);

    // 合并外部 ref 和内部 ref
    useEffect(() => {
      if (typeof ref === 'function') {
        ref(form);
      } else if (ref) {
        ref.current = form;
      }
      setInternalRef(form);
    }, [form, ref]);

    // 初始化表单数据
    useEffect(() => {
      if (open && internalRef) {
        if (item) {
          internalRef.setFieldsValue({
            biddingDocumentId: item.biddingDocumentId,
          });
          setUnits(item.units || []);
          const doc = biddingDocuments.find(d => d.id === item.biddingDocumentId);
          setSelectedBiddingDoc(doc || null);
        } else {
          internalRef.resetFields();
          setUnits([]);
          setSelectedBiddingDoc(null);
        }
      }
    }, [open, item, internalRef, biddingDocuments]);

    const isView = mode === 'view';
    const modalTitle = mode === 'create' ? '新建报名管理' : mode === 'edit' ? '编辑报名管理' : '报名管理详情';

    // 使用 useCallback 包装更新函数
    const addUnit = useCallback(() => {
      setUnits(prev => [
        ...prev,
        {
          id: Math.random().toString(36).substring(2, 9),
          unitId: '',
          unitName: '',
          submitMethod: '现场递交',
          submitDate: '',
        },
      ]);
    }, []);

    const removeUnit = useCallback((id: string) => {
      setUnits(prev => prev.filter(u => u.id !== id));
    }, []);

    const updateUnit = useCallback((id: string, field: keyof RegistrationUnit, value: unknown) => {
      setUnits(prev => prev.map(u => u.id === id ? { ...u, [field]: value } : u));
    }, []);

    // 使用 useMemo 计算表格列，避免 render 中访问 ref
    const editColumns: ColumnsType<RegistrationUnit> = useMemo(() => {
      const cols: ColumnsType<RegistrationUnit> = [
        { title: '序号', width: 60, render: (_, __, i) => i + 1 },
        {
          title: '报名单位',
          dataIndex: 'unitId',
          width: 180,
          render: (v, r) => (
            <Select
              value={v}
              placeholder="请选择单位"
              onChange={(val) => {
                const unit = mockUnits.find(u => u.id === val);
                updateUnit(r.id, 'unitId', val);
                updateUnit(r.id, 'unitName', unit?.name || '');
              }}
              style={{ width: '100%' }}
            >
              {mockUnits.map(u => <Select.Option key={u.id} value={u.id}>{u.name}</Select.Option>)}
            </Select>
          ),
        },
        {
          title: '递交方式',
          dataIndex: 'submitMethod',
          width: 100,
          render: (v, r) => (
            <Select
              value={v}
              options={SUBMIT_METHOD_OPTIONS}
              onChange={(val) => updateUnit(r.id, 'submitMethod', val)}
              style={{ width: '100%' }}
            />
          ),
        },
        {
          title: '递交日期',
          dataIndex: 'submitDate',
          width: 120,
          render: (v, r) => (
            <DatePicker
              value={v ? dayjs(v) : null}
              onChange={(d) => updateUnit(r.id, 'submitDate', d?.format('YYYY-MM-DD') || '')}
              style={{ width: '100%' }}
            />
          ),
        },
      ];

      // 根据是否有保证金动态添加列
      if (selectedBiddingDoc?.hasDeposit) {
        cols.push(
          {
            title: '交纳形式',
            dataIndex: 'paymentForm',
            width: 100,
            render: (v, r) => (
              <Select
                value={v}
                placeholder="请选择"
                options={PAYMENT_FORM_OPTIONS}
                onChange={(val) => updateUnit(r.id, 'paymentForm', val)}
                style={{ width: '100%' }}
              />
            ),
          },
          {
            title: '递交金额',
            dataIndex: 'paymentAmount',
            width: 120,
            render: (v, r) => (
              <InputNumber
                value={v}
                min={0}
                onChange={(val) => updateUnit(r.id, 'paymentAmount', val || 0)}
                style={{ width: '100%' }}
              />
            ),
          },
        );
      }

      cols.push({
        title: '操作',
        width: 60,
        render: (_, r) => (
          <Button type="link" danger onClick={() => removeUnit(r.id)}>删除</Button>
        ),
      });

      return cols;
    }, [selectedBiddingDoc?.hasDeposit, updateUnit, removeUnit]);

    // 使用 useMemo 计算查看模式的表格列
    const viewColumns: ColumnsType<RegistrationUnit> = useMemo(() => {
      const cols: ColumnsType<RegistrationUnit> = [
        { title: '序号', width: 60, render: (_, __, i) => i + 1 },
        { title: '报名单位', dataIndex: 'unitName', width: 180 },
        { title: '递交方式', dataIndex: 'submitMethod', width: 100 },
        { title: '递交日期', dataIndex: 'submitDate', width: 120 },
      ];

      // 根据是否有保证金动态添加列
      if (item?.hasDeposit) {
        cols.push(
          { title: '交纳形式', dataIndex: 'paymentForm', width: 100 },
          {
            title: '递交金额',
            dataIndex: 'paymentAmount',
            width: 120,
            render: (v) => v?.toLocaleString(),
          },
        );
      }

      return cols;
    }, [item?.hasDeposit]);

    const handleOk = async () => {
      if (!internalRef) return;
      try {
        const values = await internalRef.validateFields();
        await onOk(units, values.biddingDocumentId);
        if (mode === 'create') {
          message.success('创建成功');
        } else {
          message.success('更新成功');
        }
      } catch {
        // 校验失败
      }
    };

    return (
      <Modal
        title={modalTitle}
        open={open}
        onCancel={onCancel}
        width={defaultModalWidth}
        destroyOnHidden
        footer={isView ? (
          <Button onClick={onCancel}>关闭</Button>
        ) : (
          [
            <Button key="cancel" onClick={onCancel}>取消</Button>,
            <Button key="submit" type="primary" onClick={handleOk}>确定</Button>,
          ]
        )}
      >
        <Form form={form} component={false}>
          <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
            <Descriptions.Item label="所属招标项目">
              {isView ? item?.biddingDocumentName : (
                <Form.Item name="biddingDocumentId" rules={[{ required: true, message: '请选择招标项目' }]} noStyle>
                  <Select
                    placeholder="请选择招标项目"
                    onChange={(val) => {
                      const doc = biddingDocuments.find(d => d.id === val);
                      setSelectedBiddingDoc(doc || null);
                    }}
                  >
                    {biddingDocuments.map(d => (
                      <Select.Option key={d.id} value={d.id}>{d.documentName}</Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="所属项目">
              {isView ? item?.projectName : (selectedBiddingDoc?.projectName || '-')}
            </Descriptions.Item>
            <Descriptions.Item label="有无投标保证金">
              {isView ? (item?.hasDeposit ? '有' : '无') : (selectedBiddingDoc?.hasDeposit ? '有' : '无')}
            </Descriptions.Item>
            <Descriptions.Item label="创建时间">
              {isView ? item?.createdAt : '-'}
            </Descriptions.Item>
          </Descriptions>

          {!isView && (
            <>
              <div style={{ marginTop: 16, marginBottom: 8, fontWeight: 500 }}>报名单位明细</div>
              <Table
                size="small"
                dataSource={units}
                rowKey="id"
                pagination={false}
                columns={editColumns}
              />
              <Button
                type="dashed"
                icon={<PlusOutlined />}
                onClick={addUnit}
                style={{ marginTop: 8, width: '100%' }}
              >
                添加报名单位
              </Button>
            </>
          )}

          {isView && (
            <>
              <div style={{ marginTop: 16, marginBottom: 8, fontWeight: 500 }}>报名单位明细</div>
              <Table
                size="small"
                dataSource={item?.units || []}
                rowKey="id"
                pagination={false}
                columns={viewColumns}
              />
            </>
          )}
        </Form>
      </Modal>
    );
  },
);

RegistrationModal.displayName = 'RegistrationModal';

export default RegistrationModal;
