import { useRef, useState, useEffect } from 'react';
import { Modal, Form, Descriptions, Input, Select, DatePicker, InputNumber, Button, Space, Table, Tag } from 'antd';
import type { FormInstance } from 'antd';
import dayjs from 'dayjs';
import type { ContractRenewal } from '../../../../types';
import type { ModalMode } from '../shared/constants';
import { RENEWAL_TYPE_MAP } from '../shared/constants';
import {
  descriptionsStyle, defaultModalWidth,
} from '../../../../styles/listPage';

// Mock 合同数据
const mockContracts = [
  { id: '1', contractNo: 'HT202605001', contractName: '智慧城市建设项目采购合同', endDate: '2026-12-31' },
  { id: '2', contractNo: 'HT202605002', contractName: '数据中心运维服务合同', endDate: '2027-05-14' },
  { id: '3', contractNo: 'HT202605003', contractName: '办公设备租赁合同', endDate: '2026-11-19' },
];

interface RenewalModalProps {
  open: boolean;
  mode: ModalMode;
  item: ContractRenewal | null;
  onCancel: () => void;
  onOk: (data: Record<string, unknown>) => Promise<void>;
}

export function RenewalModal({ open, mode, item, onCancel, onOk }: RenewalModalProps) {
  const formRef = useRef<FormInstance>(null);
  const [selectedContract, setSelectedContract] = useState<typeof mockContracts[0] | null>(null);
  const [contractModalOpen, setContractModalOpen] = useState(false);

  useEffect(() => {
    if (open && formRef.current) {
      if (item) {
        formRef.current.setFieldsValue({
          ...item,
          renewalDate: dayjs(item.renewalDate),
        });
        setSelectedContract(mockContracts.find(c => c.id === item.contractId) || null);
      } else {
        formRef.current.resetFields();
        setSelectedContract(null);
      }
    }
  }, [open, item]);

  // 计算续签后结束日期
  const calculateNewEndDate = () => {
    if (!selectedContract) return '';
    const period = formRef.current?.getFieldValue('renewalPeriod') || 0;
    const unit = formRef.current?.getFieldValue('renewalUnit') || 'month';
    const originalEnd = dayjs(selectedContract.endDate);
    if (unit === 'year') {
      return originalEnd.add(period, 'year').format('YYYY-MM-DD');
    }
    return originalEnd.add(period, 'month').format('YYYY-MM-DD');
  };

  const handleOk = async () => {
    if (!formRef.current) return;
    try {
      const values = await formRef.current.validateFields();
      const data = {
        ...values,
        renewalDate: values.renewalDate?.format('YYYY-MM-DD'),
        contractId: selectedContract?.id,
        contractNo: selectedContract?.contractNo,
        contractName: selectedContract?.contractName,
        originalEndDate: selectedContract?.endDate,
        newEndDate: calculateNewEndDate(),
      };
      await onOk(data);
    } catch { /* 校验失败 */ }
  };

  const modalTitle = mode === 'create' ? '新建合同续签' : mode === 'edit' ? '编辑合同续签' : '合同续签详情';

  return (
    <>
      <Modal
        title={modalTitle}
        open={open}
        onCancel={onCancel}
        destroyOnHidden
        width={defaultModalWidth}
        footer={mode === 'view'
          ? <Button onClick={onCancel}>关闭</Button>
          : [<Button key="cancel" onClick={onCancel}>取消</Button>, <Button key="submit" type="primary" onClick={handleOk}>确定</Button>]
        }
      >
        <Form ref={formRef} component={false}>
          <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
            <Descriptions.Item label="关联合同">
              {mode === 'view' ? `${item?.contractNo} - ${item?.contractName}` : (
                <Space>
                  <Input value={selectedContract ? `${selectedContract.contractNo} - ${selectedContract.contractName}` : ''} placeholder="请选择合同" readOnly style={{ width: 280 }} />
                  <Button onClick={() => setContractModalOpen(true)}>选择</Button>
                </Space>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="续签编号">
              {mode === 'view' ? item?.renewalNo : (
                <Form.Item name="renewalNo" rules={[{ required: true, message: '请输入续签编号' }]} noStyle><Input placeholder="自动生成" /></Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="续签申请日期">
              {mode === 'view' ? item?.renewalDate : (
                <Form.Item name="renewalDate" rules={[{ required: true, message: '请选择续签申请日期' }]} noStyle><DatePicker style={{ width: '100%' }} /></Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="续签类型">
              {mode === 'view' ? <Tag color={RENEWAL_TYPE_MAP[item?.renewalType ?? 'manual']?.color}>{RENEWAL_TYPE_MAP[item?.renewalType ?? 'manual']?.label}</Tag> : (
                <Form.Item name="renewalType" rules={[{ required: true, message: '请选择续签类型' }]} noStyle>
                  <Select placeholder="请选择续签类型">
                    <Select.Option value="manual">手动续签</Select.Option>
                    <Select.Option value="auto">自动续签</Select.Option>
                  </Select>
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="原合同结束日期">
              {selectedContract?.endDate || item?.originalEndDate || '-'}
            </Descriptions.Item>
            <Descriptions.Item label="续签期限">
              {mode === 'view' ? `${item?.renewalPeriod}${item?.renewalUnit === 'year' ? '年' : '个月'}` : (
                <Space>
                  <Form.Item name="renewalPeriod" rules={[{ required: true, message: '请输入续签期限' }]} noStyle><InputNumber min={1} style={{ width: 100 }} /></Form.Item>
                  <Form.Item name="renewalUnit" rules={[{ required: true }]} noStyle>
                    <Select style={{ width: 80 }}>
                      <Select.Option value="month">个月</Select.Option>
                      <Select.Option value="year">年</Select.Option>
                    </Select>
                  </Form.Item>
                </Space>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="续签后结束日期">
              {mode === 'view' ? item?.newEndDate : (selectedContract ? calculateNewEndDate() : '-')}
            </Descriptions.Item>
            <Descriptions.Item label="续签说明">
              {mode === 'view' ? (item?.renewalRemark || '暂无') : (
                <Form.Item name="renewalRemark" noStyle><Input.TextArea placeholder="请输入续签说明" rows={2} /></Form.Item>
              )}
            </Descriptions.Item>
          </Descriptions>
        </Form>
      </Modal>
      <Modal title="选择合同" open={contractModalOpen} onCancel={() => setContractModalOpen(false)} footer={null} width={600}>
        <Table
          size="small"
          rowKey="id"
          columns={[
            { title: '合同编号', dataIndex: 'contractNo', width: 140 },
            { title: '合同名称', dataIndex: 'contractName', ellipsis: true },
            { title: '结束日期', dataIndex: 'endDate', width: 120 },
            { title: '操作', width: 80, render: (_: unknown, record: typeof mockContracts[0]) => (
              <Button type="link" onClick={() => { setSelectedContract(record); setContractModalOpen(false); }}>选择</Button>
            )},
          ]}
          dataSource={mockContracts}
          pagination={false}
        />
      </Modal>
    </>
  );
}
