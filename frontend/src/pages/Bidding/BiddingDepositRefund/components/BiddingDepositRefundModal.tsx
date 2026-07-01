import { forwardRef, useImperativeHandle } from 'react';
import {
  Modal, Form, Select, Descriptions, Input, DatePicker, InputNumber, Button, Table,
} from 'antd';
import type { FormInstance } from 'antd';
import type { DepositRefund, RefundRecord } from '../../../../types';
import { REFUND_STATUS_MAP, REFUND_METHOD_OPTIONS } from '../shared';
import {
  descriptionsStyle, defaultModalWidth,
} from '../../../../styles/listPage';

interface BiddingDepositRefundModalProps {
  open: boolean;
  mode: 'view' | 'refund';
  item: DepositRefund | null;
  onOk: (data: Partial<DepositRefund>) => Promise<void>;
  onCancel: () => void;
}

export interface BiddingDepositRefundModalRef {
  formRef: FormInstance;
}

const BiddingDepositRefundModal = forwardRef<BiddingDepositRefundModalRef, BiddingDepositRefundModalProps>(
  ({ open, mode, item, onOk, onCancel }, ref) => {
    const [formRef] = Form.useForm();

    useImperativeHandle(ref, () => ({
      formRef,
    }));

    const handleOk = async () => {
      if (!item) return;
      try {
        const values = await formRef.validateFields();
        const newRefund: RefundRecord = {
          id: Math.random().toString(36).substring(2, 9),
          amount: values.amount,
          date: values.date?.format('YYYY-MM-DD'),
          method: values.method,
          account: values.account,
          remark: values.remark,
          attachments: [],
        };
        const newRefunds = [...item.refunds, newRefund];
        const newRefundedAmount = item.refundedAmount + values.amount;
        const newRefundableAmount = item.submittedAmount - newRefundedAmount;
        const newStatus = newRefundableAmount <= 0 ? 'refunded' : 'refunding';
        await onOk({
          refunds: newRefunds,
          refundedAmount: newRefundedAmount,
          refundableAmount: newRefundableAmount,
          refundStatus: newStatus,
        });
      } catch {
        // 校验失败
      }
    };

    const title = mode === 'view' ? '退还详情' : '退还登记';
    const isView = mode === 'view';

    return (
      <Modal
        title={title}
        open={open}
        onCancel={onCancel}
        width={isView ? defaultModalWidth : 600}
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
        {isView ? (
          <>
            <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
              <Descriptions.Item label="退还编号">{item?.refundNo}</Descriptions.Item>
              <Descriptions.Item label="所属招标项目">{item?.biddingDocumentName}</Descriptions.Item>
              <Descriptions.Item label="投标单位">{item?.unitName}</Descriptions.Item>
              <Descriptions.Item label="递交金额(元)">{item?.submittedAmount?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="已退金额(元)">{item?.refundedAmount?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="可退金额(元)">{item?.refundableAmount?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="退还状态">
                {(() => {
                  const statusItem = item ? REFUND_STATUS_MAP[item.refundStatus] : null;
                  return statusItem
                    ? (
                      <span style={{ color: statusItem.color === 'success' ? '#52c41a' : statusItem.color === 'processing' ? '#1890ff' : '#8c8c8c' }}>
                        {statusItem.label}
                      </span>
                    )
                    : '-';
                })()}
              </Descriptions.Item>
              <Descriptions.Item label="创建时间">{item?.createdAt}</Descriptions.Item>
            </Descriptions>

            <div style={{ marginTop: 16, marginBottom: 8, fontWeight: 500 }}>退还记录</div>
            <Table
              size="small"
              dataSource={item?.refunds || []}
              rowKey="id"
              pagination={false}
              columns={[
                { title: '序号', width: 60, render: (_, __, i) => i + 1 },
                { title: '退还金额(元)', dataIndex: 'amount', width: 120, render: (v: number) => v?.toLocaleString() },
                { title: '退还日期', dataIndex: 'date', width: 120 },
                { title: '退还方式', dataIndex: 'method', width: 100 },
                { title: '收款账号', dataIndex: 'account', width: 150 },
                { title: '备注', dataIndex: 'remark' },
              ]}
            />
          </>
        ) : (
          <>
            <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
              <Descriptions.Item label="投标单位">{item?.unitName}</Descriptions.Item>
              <Descriptions.Item label="递交金额(元)">{item?.submittedAmount?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="已退金额(元)">{item?.refundedAmount?.toLocaleString()}</Descriptions.Item>
              <Descriptions.Item label="可退金额(元)">{item?.refundableAmount?.toLocaleString()}</Descriptions.Item>
            </Descriptions>

            <div style={{ marginTop: 16, marginBottom: 8, fontWeight: 500 }}>本次退还信息</div>
            <Form form={formRef} layout="vertical">
              <Form.Item name="amount" label="本次退还金额(元)" rules={[{ required: true, message: '请输入退还金额' }]}>
                <InputNumber min={0} max={item?.refundableAmount || 0} style={{ width: '100%' }} />
              </Form.Item>
              <Form.Item name="date" label="退还日期" rules={[{ required: true, message: '请选择退还日期' }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
              <Form.Item name="method" label="退还方式" rules={[{ required: true, message: '请选择退还方式' }]}>
                <Select options={REFUND_METHOD_OPTIONS} placeholder="请选择" />
              </Form.Item>
              <Form.Item name="account" label="收款账号">
                <Input />
              </Form.Item>
              <Form.Item name="remark" label="退还说明">
                <Input.TextArea rows={2} />
              </Form.Item>
            </Form>
          </>
        )}
      </Modal>
    );
  },
);

BiddingDepositRefundModal.displayName = 'BiddingDepositRefundModal';

export default BiddingDepositRefundModal;
