import { forwardRef, useImperativeHandle, useRef, useEffect } from 'react';
import { Modal, Form, Descriptions, Input, Select, DatePicker, Button } from 'antd';
import type { FormInstance } from 'antd';
import dayjs from 'dayjs';
import type { BiddingClarification } from '../../../../types';
import type { ModalMode } from '../shared';
import { mockBiddingDocuments } from '../shared';
import { defaultModalWidth, descriptionsStyle } from '../../../../styles/listPage';

interface ClarificationModalProps {
  open: boolean;
  mode: ModalMode;
  item: BiddingClarification | null;
  onOk: (values: Record<string, unknown>) => Promise<void>;
  onCancel: () => void;
}

export interface ClarificationModalRef {
  form: FormInstance | null;
}

const ClarificationModal = forwardRef<ClarificationModalRef, ClarificationModalProps>(
  ({ open, mode, item, onOk, onCancel }, ref) => {
    const formRef = useRef<FormInstance>(null);
    const isView = mode === 'view';

    // 暴露 formRef 给父组件
    useImperativeHandle(ref, () => ({
      form: formRef.current,
    }));

    // 弹窗打开时设置表单值
    useEffect(() => {
      if (open && formRef.current) {
        if (item) {
          formRef.current.setFieldsValue({
            ...item,
            publishDate: item.publishDate ? dayjs(item.publishDate) : null,
          });
        } else {
          formRef.current.resetFields();
        }
      }
    }, [open, item]);

    const handleSubmit = async () => {
      if (!formRef.current) return;
      try {
        const values = await formRef.current.validateFields();
        await onOk(values);
      } catch {
        // 校验失败
      }
    };

    const modalTitle = mode === 'create' ? '新建答疑补遗文件' : mode === 'edit' ? '编辑答疑补遗文件' : '答疑补遗文件详情';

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
            [
              <Button key="cancel" onClick={onCancel}>
                取消
              </Button>,
              <Button key="submit" type="primary" onClick={handleSubmit}>
                确定
              </Button>,
            ]
          )
        }
      >
        <Form ref={formRef} component={false}>
          <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
            <Descriptions.Item label="文件名称">
              {isView ? (
                item?.documentName
              ) : (
                <Form.Item name="documentName" rules={[{ required: true, message: '请输入文件名称' }]} noStyle>
                  <Input />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="文件编号">
              {isView ? (
                item?.documentNo
              ) : (
                <Form.Item name="documentNo" noStyle>
                  <Input />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="关联招标文件">
              {isView ? (
                item?.biddingDocumentName
              ) : (
                <Form.Item name="biddingDocumentId" rules={[{ required: true, message: '请选择关联招标文件' }]} noStyle>
                  <Select placeholder="请选择招标文件">
                    {mockBiddingDocuments.map((d) => (
                      <Select.Option key={d.id} value={d.id}>
                        {d.documentName}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="所属项目">
              {isView ? (
                item?.projectName
              ) : (
                <Form.Item name="projectName" noStyle>
                  <Input disabled />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="发布日期">
              {isView ? (
                item?.publishDate
              ) : (
                <Form.Item name="publishDate" rules={[{ required: true, message: '请选择发布日期' }]} noStyle>
                  <DatePicker style={{ width: '100%' }} />
                </Form.Item>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="创建时间">{isView ? item?.createdAt : '-'}</Descriptions.Item>
            <Descriptions.Item label="答疑补遗内容" span={2}>
              {isView ? (
                item?.content || '暂无'
              ) : (
                <Form.Item name="content" rules={[{ required: true, message: '请输入答疑补遗内容' }]} noStyle>
                  <Input.TextArea rows={4} />
                </Form.Item>
              )}
            </Descriptions.Item>
          </Descriptions>
        </Form>
      </Modal>
    );
  }
);

ClarificationModal.displayName = 'ClarificationModal';

export default ClarificationModal;
