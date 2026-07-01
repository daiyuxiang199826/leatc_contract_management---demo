import { forwardRef, useEffect, useRef, useState } from 'react';
import { Modal, Form, Select, Descriptions, Input, DatePicker, InputNumber, Button } from 'antd';
import type { FormInstance } from 'antd';
import dayjs from 'dayjs';
import type { AwardNotice } from '../../../../types';
import type { ModalMode } from '../shared';
import { mockBiddingDocuments } from '../shared';
import { descriptionsStyle, defaultModalWidth } from '../../../../styles/listPage';

interface BiddingAwardNoticeModalProps {
  open: boolean;
  mode: ModalMode;
  item: AwardNotice | null;
  onOk: (values: unknown) => Promise<void>;
  onCancel: () => void;
}

const BiddingAwardNoticeModal = forwardRef<FormInstance, BiddingAwardNoticeModalProps>(
  ({ open, mode, item, onOk, onCancel }, ref) => {
    const [selectedBiddingDocId, setSelectedBiddingDocId] = useState<string | undefined>(undefined);
    const internalRef = useRef<FormInstance | null>(null);

    // 合并外部 ref 和内部 ref
    useEffect(() => {
      if (ref) {
        if (typeof ref === 'function') {
          ref(internalRef.current);
        } else {
          ref.current = internalRef.current;
        }
      }
    }, [internalRef, ref]);

    // 弹窗打开时回填或重置表单
    useEffect(() => {
      if (open && internalRef.current) {
        if (item) {
          internalRef.current.setFieldsValue({
            ...item,
            issueDate: item.issueDate ? dayjs(item.issueDate) : null,
            signDeadline: item.signDeadline ? dayjs(item.signDeadline) : null,
          });
          setSelectedBiddingDocId(item.biddingDocumentId);
        } else {
          internalRef.current.resetFields();
          setSelectedBiddingDocId(undefined);
        }
      }
    }, [open, item]);

    // 根据选中的招标项目获取中标单位名称
    const winnerName = selectedBiddingDocId
      ? mockBiddingDocuments.find(d => d.id === selectedBiddingDocId)?.winnerName ?? '-'
      : '-';

    const handleOk = async () => {
      if (!internalRef.current) return;
      try {
        const values = await internalRef.current.validateFields();
        const selectedDoc = mockBiddingDocuments.find(d => d.id === values.biddingDocumentId);
        const submitData = {
          ...values,
          issueDate: values.issueDate?.format('YYYY-MM-DD'),
          signDeadline: values.signDeadline?.format('YYYY-MM-DD'),
          biddingDocumentName: selectedDoc?.documentName || '',
          winnerId: selectedDoc?.winnerId ?? '',
          winnerName: selectedDoc?.winnerName ?? '',
        };
        await onOk(submitData);
      } catch { /* 校验失败，Ant Design 自动显示提示 */ }
    };

    const title = mode === 'create' ? '新建中标通知' : mode === 'edit' ? '编辑中标通知' : '中标通知详情';
    const isView = mode === 'view';

    return (
      <Modal
        title={title}
        open={open}
        onCancel={onCancel}
        width={defaultModalWidth}
        destroyOnHidden
        footer={isView
          ? <Button onClick={onCancel}>关闭</Button>
          : [
              <Button key="cancel" onClick={onCancel}>取消</Button>,
              <Button key="submit" type="primary" onClick={handleOk}>确定</Button>,
            ]
        }
      >
        <Form ref={internalRef} component={false}>
          <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
            <Descriptions.Item label="所属招标项目">
              {isView ? item?.biddingDocumentName : (
                <Form.Item name="biddingDocumentId" rules={[{ required: true, message: '请选择招标项目' }]} noStyle>
                  <Select
                    placeholder="请选择招标项目"
                    onChange={(value) => setSelectedBiddingDocId(value)}
                  >
                    {mockBiddingDocuments.map(d => (
                      <Select.Option key={d.id} value={d.id}>{d.documentName}</Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="通知编号">
              {isView ? item?.noticeNo : <Form.Item name="noticeNo" noStyle><Input /></Form.Item>}
            </Descriptions.Item>
            <Descriptions.Item label="发出日期">
              {isView ? item?.issueDate : (
                <Form.Item name="issueDate" rules={[{ required: true, message: '请选择发出日期' }]} noStyle>
                  <DatePicker style={{ width: '100%' }} />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="中标单位">
              {isView ? item?.winnerName : winnerName}
            </Descriptions.Item>
            <Descriptions.Item label="中标金额(元)">
              {isView ? item?.awardAmount?.toLocaleString() : (
                <Form.Item name="awardAmount" rules={[{ required: true, message: '请输入中标金额' }]} noStyle>
                  <InputNumber min={0} style={{ width: '100%' }} />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="要求签约截止日">
              {isView ? item?.signDeadline : (
                <Form.Item name="signDeadline" noStyle>
                  <DatePicker style={{ width: '100%' }} />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="创建时间">
              {isView ? item?.createdAt : '-'}
            </Descriptions.Item>
            <Descriptions.Item label="备注">
              {isView ? (item?.remark || '暂无') : (
                <Form.Item name="remark" noStyle>
                  <Input.TextArea rows={2} />
                </Form.Item>
              )}
            </Descriptions.Item>
          </Descriptions>
        </Form>
      </Modal>
    );
  }
);

BiddingAwardNoticeModal.displayName = 'BiddingAwardNoticeModal';

export default BiddingAwardNoticeModal;
