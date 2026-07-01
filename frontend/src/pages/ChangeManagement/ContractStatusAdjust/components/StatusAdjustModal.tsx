import { useRef, useState, useEffect } from 'react';
import { Modal, Form, Descriptions, Input, Select, DatePicker, Button, Space, Table, Tag } from 'antd';
import type { FormInstance } from 'antd';
import dayjs from 'dayjs';
import type { ContractStatusAdjust } from '../../../../types';
import type { ModalMode } from '../shared/constants';
import { CONTRACT_STATUS_MAP } from '../shared/constants';
import {
  descriptionsStyle, defaultModalWidth,
} from '../../../../styles/listPage';

// Mock 合同数据
const mockContracts = [
  { id: '1', contractNo: 'HT202605001', contractName: '智慧城市建设项目采购合同', status: '正常' },
  { id: '2', contractNo: 'HT202605002', contractName: '数据中心运维服务合同', status: '挂起' },
  { id: '3', contractNo: 'HT202605003', contractName: '办公设备租赁合同', status: '正常' },
];

interface StatusAdjustModalProps {
  open: boolean;
  mode: ModalMode;
  item: ContractStatusAdjust | null;
  onCancel: () => void;
  onOk: (data: Record<string, unknown>) => Promise<void>;
}

export function StatusAdjustModal({ open, mode, item, onCancel, onOk }: StatusAdjustModalProps) {
  const formRef = useRef<FormInstance>(null);
  const [selectedContract, setSelectedContract] = useState<typeof mockContracts[0] | null>(null);
  const [contractModalOpen, setContractModalOpen] = useState(false);

  useEffect(() => {
    if (open && formRef.current) {
      if (item) {
        formRef.current.setFieldsValue({
          ...item,
          adjustDate: dayjs(item.adjustDate),
        });
        setSelectedContract(mockContracts.find(c => c.id === item.contractId) || null);
      } else {
        formRef.current.resetFields();
        setSelectedContract(null);
      }
    }
  }, [open, item]);

  const handleOk = async () => {
    if (!formRef.current) return;
    try {
      const values = await formRef.current.validateFields();
      const data = {
        ...values,
        adjustDate: values.adjustDate?.format('YYYY-MM-DD'),
        contractId: selectedContract?.id || item?.contractId,
        contractNo: selectedContract?.contractNo || item?.contractNo,
        contractName: selectedContract?.contractName || item?.contractName,
        currentStatus: selectedContract?.status || item?.currentStatus,
      };
      await onOk(data);
    } catch { /* 校验失败 */ }
  };

  const modalTitle = mode === 'create' ? '新建合同状态调整' : mode === 'edit' ? '编辑合同状态调整' : '合同状态调整详情';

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
            <Descriptions.Item label="调整编号">
              {mode === 'view' ? item?.adjustNo : (
                <Form.Item name="adjustNo" rules={[{ required: true, message: '请输入调整编号' }]} noStyle><Input placeholder="自动生成" /></Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="调整日期">
              {mode === 'view' ? item?.adjustDate : (
                <Form.Item name="adjustDate" rules={[{ required: true, message: '请选择调整日期' }]} noStyle><DatePicker style={{ width: '100%' }} /></Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="当前合同状态">
              {selectedContract?.status || item?.currentStatus || '-'}
            </Descriptions.Item>
            <Descriptions.Item label="调整为状态">
              {mode === 'view' ? <Tag color={CONTRACT_STATUS_MAP[item?.newStatus ?? '']?.color}>{CONTRACT_STATUS_MAP[item?.newStatus ?? '']?.label}</Tag> : (
                <Form.Item name="newStatus" rules={[{ required: true, message: '请选择调整为状态' }]} noStyle>
                  <Select placeholder="请选择">
                    <Select.Option value="normal">正常</Select.Option>
                    <Select.Option value="suspend">挂起</Select.Option>
                    <Select.Option value="terminate">终止</Select.Option>
                    <Select.Option value="close">关闭</Select.Option>
                  </Select>
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="调整原因" span={2}>
              {mode === 'view' ? item?.adjustReason : (
                <Form.Item name="adjustReason" rules={[{ required: true, message: '请输入调整原因' }]} noStyle><Input.TextArea rows={2} placeholder="请输入调整原因" /></Form.Item>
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
            { title: '当前状态', dataIndex: 'status', width: 100 },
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
