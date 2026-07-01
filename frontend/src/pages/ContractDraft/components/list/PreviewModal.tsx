/**
 * 范本预览弹窗组件
 */

import { Modal, Space, Button } from 'antd';
import type { ContractTemplate } from '../../../../types';

interface PreviewModalProps {
  open: boolean;
  template: ContractTemplate | null;
  onCancel: () => void;
  onDownload: (template: ContractTemplate) => void;
  onSelect: (template: ContractTemplate) => void;
}

export function PreviewModal({
  open,
  template,
  onCancel,
  onDownload,
  onSelect,
}: PreviewModalProps) {
  if (!template) return null;

  return (
    <Modal
      title={template.name || '范本预览'}
      open={open}
      onCancel={onCancel}
      footer={
        <Space>
          <Button onClick={onCancel}>关闭</Button>
          <Button type="primary" onClick={() => onDownload(template)}>
            下载
          </Button>
          <Button
            type="primary"
            style={{ background: '#52c41a' }}
            onClick={() => {
              onCancel();
              onSelect(template);
            }}
          >
            选择此范本
          </Button>
        </Space>
      }
      width={800}
      destroyOnHidden
    >
      <div>
        <div style={{ marginBottom: 16, color: '#666' }}>
          合同类型：{template.contractType}
        </div>
        {/* TODO: 对接后端后需使用 DOMPurify 对 HTML 内容进行消毒，防止 XSS 攻击 */}
        <div
          style={{
            padding: 24,
            background: '#fafafa',
            borderRadius: 8,
            border: '1px solid #e8e8e8',
            maxHeight: 500,
            overflow: 'auto',
          }}
          dangerouslySetInnerHTML={{
            __html: template.content || '<p style="color: #999;">暂无内容</p>',
          }}
        />
      </div>
    </Modal>
  );
}
