import { Modal, Button, Tag } from 'antd';
import { FileTextOutlined } from '@ant-design/icons';
import type { ContractTemplate } from '../../../types';
import { CONTRACT_TYPE_COLOR } from '../shared/constants';

interface PreviewModalProps {
  open: boolean;
  item: ContractTemplate | null;
  onCancel: () => void;
}

export default function PreviewModal({ open, item, onCancel }: PreviewModalProps) {
  const renderContentPreview = () => {
    if (!item) return null;

    if (item.contentMode === 'file') {
      if (item.contentFileType === 'pdf' && item.contentFile) {
        return (
          <iframe
            src={item.contentFile}
            style={{ width: '100%', height: 500, border: 'none' }}
            title="PDF预览"
          />
        );
      }
      if (item.contentFileType === 'word' && item.contentFile) {
        return (
          <div style={{ padding: 16, background: '#f5f5f5', borderRadius: 4, textAlign: 'center' }}>
            <FileTextOutlined style={{ fontSize: 48, color: '#1677ff', marginBottom: 16 }} />
            <p style={{ marginBottom: 8 }}>{item.contentFileName}</p>
            <Button type="primary" href={item.contentFile} target="_blank">下载查看 Word 文件</Button>
          </div>
        );
      }
    }

    return (
      <div
        style={{
          border: '1px solid #d9d9d9',
          borderRadius: 4,
          padding: 16,
          minHeight: 300,
          background: '#fafafa',
          maxHeight: 500,
          overflow: 'auto',
        }}
        dangerouslySetInnerHTML={{ __html: item.content || '<p style="color:#999">暂无正文内容</p>' }}
      />
    );
  };

  return (
    <Modal
      title={`预览 - ${item?.name || ''}`}
      open={open}
      onCancel={onCancel}
      footer={<Button onClick={onCancel}>关闭</Button>}
      width={900}
      destroyOnHidden
    >
      {item && (
        <div>
          <div style={{ marginBottom: 16, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <span><strong>范本编号：</strong>{item.templateNo}</span>
            <span>
              <strong>合同类型：</strong>
              <Tag color={CONTRACT_TYPE_COLOR[item.contractType] || 'default'}>{item.contractType}</Tag>
            </span>
            <span><strong>版本号：</strong>{item.version}</span>
            <span>
              <strong>正文模式：</strong>
              <Tag color={item.contentMode === 'file' ? 'blue' : 'green'}>
                {item.contentMode === 'file' ? '文件上传' : '在线编写'}
              </Tag>
            </span>
          </div>
          {renderContentPreview()}
        </div>
      )}
    </Modal>
  );
}
