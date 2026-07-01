import { forwardRef, useEffect, useMemo } from 'react';
import { Modal, Form, Select, Descriptions, Input, DatePicker, InputNumber, Button } from 'antd';
import type { FormInstance } from 'antd';
import dayjs from 'dayjs';
import type { GuaranteeNotice } from '../../../../types';
import { PAYMENT_METHOD_OPTIONS } from '../shared';
import type { ModalMode } from '../shared';
import { defaultModalWidth, descriptionsStyle } from '../../../../styles/listPage';

interface SimpleBiddingDocument {
  id: string;
  documentName: string;
  winnerId?: string;
  winnerName?: string;
}

interface BiddingGuaranteeNoticeModalProps {
  open: boolean;
  mode: ModalMode;
  item: GuaranteeNotice | null;
  onOk: () => Promise<void>;
  onCancel: () => void;
  biddingDocuments: SimpleBiddingDocument[];
}

const BiddingGuaranteeNoticeModal = forwardRef<FormInstance, BiddingGuaranteeNoticeModalProps>(
  ({ open, mode, item, onOk, onCancel, biddingDocuments }, ref) => {
    const [form] = Form.useForm();
    const isView = mode === 'view';
    const modalTitle = useMemo(() => {
      if (mode === 'create') return '新建中标担保办理通知';
      if (mode === 'edit') return '编辑中标担保办理通知';
      return '中标担保办理通知详情';
    }, [mode]);

    // 使用 Form.useWatch 监听招标项目选择，避免在 render 中访问 ref
    const selectedBiddingDocId = Form.useWatch('biddingDocumentId', form);

    // 根据选择的招标项目获取中标单位名称
    const selectedDocWinnerName = useMemo(() => {
      if (!selectedBiddingDocId) return '-';
      const doc = biddingDocuments.find(d => d.id === selectedBiddingDocId);
      return doc?.winnerName || '-';
    }, [selectedBiddingDocId, biddingDocuments]);

    useEffect(() => {
      if (open) {
        if (item) {
          form.setFieldsValue({
            ...item,
            issueDate: item.issueDate ? dayjs(item.issueDate) : null,
            deadline: item.deadline ? dayjs(item.deadline) : null,
          });
        } else {
          form.resetFields();
        }
      }
    }, [open, item, form]);

    const handleOk = async () => {
      try {
        await form.validateFields();
        await onOk();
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
        footer={
          isView ? (
            <Button onClick={onCancel}>关闭</Button>
          ) : (
            <>
              <Button onClick={onCancel}>取消</Button>
              <Button type="primary" onClick={handleOk}>
                确定
              </Button>
            </>
          )
        }
      >
        <Form form={form} component={false} ref={ref}>
          <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
            <Descriptions.Item label="所属招标项目">
              {isView ? (
                item?.biddingDocumentName
              ) : (
                <Form.Item name="biddingDocumentId" rules={[{ required: true, message: '请选择招标项目' }]} noStyle>
                  <Select placeholder="请选择招标项目">
                    {biddingDocuments.map((d) => (
                      <Select.Option key={d.id} value={d.id}>
                        {d.documentName}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="通知编号">
              {isView ? item?.noticeNo : <Form.Item name="noticeNo" noStyle><Input /></Form.Item>}
            </Descriptions.Item>
            <Descriptions.Item label="发出日期">
              {isView ? (
                item?.issueDate
              ) : (
                <Form.Item name="issueDate" rules={[{ required: true, message: '请选择发出日期' }]} noStyle>
                  <DatePicker style={{ width: '100%' }} />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="担保办理单位">
              {isView ? item?.unitName : selectedDocWinnerName}
            </Descriptions.Item>
            <Descriptions.Item label="履约保证金(元)">
              {isView ? (
                item?.depositAmount?.toLocaleString()
              ) : (
                <Form.Item name="depositAmount" rules={[{ required: true, message: '请输入履约保证金' }]} noStyle>
                  <InputNumber min={0} style={{ width: '100%' }} />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="缴纳截止日期">
              {isView ? (
                item?.deadline
              ) : (
                <Form.Item name="deadline" noStyle>
                  <DatePicker style={{ width: '100%' }} />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="缴纳方式">
              {isView ? (
                item?.paymentMethod
              ) : (
                <Form.Item name="paymentMethod" noStyle>
                  <Select options={PAYMENT_METHOD_OPTIONS} placeholder="请选择" />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="创建时间">{isView ? item?.createdAt : '-'}</Descriptions.Item>
            <Descriptions.Item label="备注" span={2}>
              {isView ? (
                item?.remark || '暂无'
              ) : (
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

BiddingGuaranteeNoticeModal.displayName = 'BiddingGuaranteeNoticeModal';

export default BiddingGuaranteeNoticeModal;
