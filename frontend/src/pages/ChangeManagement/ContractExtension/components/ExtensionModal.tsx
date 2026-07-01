import { useRef, useState, useEffect } from 'react';
import { Modal, Form, Descriptions, Input, Select, DatePicker, InputNumber, Button, Space, Table, Tag } from 'antd';
import type { FormInstance } from 'antd';
import dayjs from 'dayjs';
import type { ContractExtension } from '../../../../types';
import type { ModalMode } from '../shared/constants';
import {
  descriptionsStyle, defaultModalWidth,
} from '../../../../styles/listPage';

// Mock 合同数据
const mockContracts = [
  { id: '1', contractNo: 'HT202605001', contractName: '智慧城市建设项目采购合同', endDate: '2026-12-31' },
  { id: '2', contractNo: 'HT202605002', contractName: '数据中心运维服务合同', endDate: '2027-05-14' },
  { id: '3', contractNo: 'HT202605003', contractName: '办公设备租赁合同', endDate: '2026-11-19' },
];

interface ExtensionModalProps {
  open: boolean;
  mode: ModalMode;
  item: ContractExtension | null;
  onCancel: () => void;
  onOk: (data: Record<string, unknown>) => Promise<void>;
}

export function ExtensionModal({ open, mode, item, onCancel, onOk }: ExtensionModalProps) {
  const formRef = useRef<FormInstance>(null);
  const [selectedContract, setSelectedContract] = useState<typeof mockContracts[0] | null>(null);
  const [contractModalOpen, setContractModalOpen] = useState(false);
  const [extensionDays, setExtensionDays] = useState(0);

  useEffect(() => {
    if (open && formRef.current) {
      if (item) {
        formRef.current.setFieldsValue({
          ...item,
          extensionDate: dayjs(item.extensionDate),
        });
        setSelectedContract(mockContracts.find(c => c.id === item.contractId) || null);
        setExtensionDays(item.extensionDays);
      } else {
        formRef.current.resetFields();
        setSelectedContract(null);
        setExtensionDays(0);
      }
    }
  }, [open, item]);

  const handleOk = async () => {
    if (!formRef.current) return;
    try {
      const values = await formRef.current.validateFields();
      const originalEndDate = selectedContract?.endDate || item?.originalEndDate || '';
      const newEndDate = dayjs(originalEndDate).add(extensionDays, 'day').format('YYYY-MM-DD');
      const data = {
        ...values,
        extensionDate: values.extensionDate?.format('YYYY-MM-DD'),
        contractId: selectedContract?.id || item?.contractId,
        contractNo: selectedContract?.contractNo || item?.contractNo,
        contractName: selectedContract?.contractName || item?.contractName,
        originalEndDate,
        extensionDays,
        newEndDate,
      };
      await onOk(data);
    } catch { /* 校验失败 */ }
  };

  const modalTitle = mode === 'create' ? '新建合同顺延' : mode === 'edit' ? '编辑合同顺延' : '合同顺延详情';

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
            <Descriptions.Item label="顺延编号">
              {mode === 'view' ? item?.extensionNo : (
                <Form.Item name="extensionNo" rules={[{ required: true, message: '请输入顺延编号' }]} noStyle><Input placeholder="自动生成" /></Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="顺延申请日期">
              {mode === 'view' ? item?.extensionDate : (
                <Form.Item name="extensionDate" rules={[{ required: true, message: '请选择顺延申请日期' }]} noStyle><DatePicker style={{ width: '100%' }} /></Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="顺延原因" span={2}>
              {mode === 'view' ? item?.extensionReason : (
                <Form.Item name="extensionReason" rules={[{ required: true, message: '请输入顺延原因' }]} noStyle><Input.TextArea rows={2} placeholder="请输入顺延原因" /></Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="原合同结束日期">
              {selectedContract?.endDate || item?.originalEndDate || '-'}
            </Descriptions.Item>
            <Descriptions.Item label="顺延天数">
              {mode === 'view' ? `${item?.extensionDays}天` : (
                <Form.Item name="extensionDays" rules={[{ required: true, message: '请输入顺延天数' }]} noStyle>
                  <InputNumber min={1} style={{ width: '100%' }} onChange={(v) => setExtensionDays(v || 0)} />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="顺延后结束日期">
              {mode === 'view' ? item?.newEndDate : ((selectedContract || item) ? dayjs(selectedContract?.endDate || item?.originalEndDate).add(extensionDays, 'day').format('YYYY-MM-DD') : '-')}
            </Descriptions.Item>
            <Descriptions.Item label="是否影响付款计划">
              {mode === 'view' ? <Tag color={item?.affectPaymentPlan ? 'orange' : 'default'}>{item?.affectPaymentPlan ? '是' : '否'}</Tag> : (
                <Form.Item name="affectPaymentPlan" rules={[{ required: true, message: '请选择' }]} noStyle>
                  <Select>
                    <Select.Option value={true}>是</Select.Option>
                    <Select.Option value={false}>否</Select.Option>
                  </Select>
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="付款计划调整说明" span={2}>
              {mode === 'view' ? (item?.paymentPlanRemark || '暂无') : (
                <Form.Item name="paymentPlanRemark" noStyle><Input.TextArea rows={2} placeholder="请输入付款计划调整说明" /></Form.Item>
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
