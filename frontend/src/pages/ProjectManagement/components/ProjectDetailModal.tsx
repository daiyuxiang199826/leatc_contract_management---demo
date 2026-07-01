// 项目详情弹窗

import { Modal, Button, Descriptions, Card, Tag, Divider, Image } from 'antd';
import { defaultModalWidth, descriptionsStyle } from '@/styles/listPage';
import { PROJECT_STATUS_COLOR, PROJECT_STATUS_LABEL } from '../shared/constants';
import type { Project } from '@/types';

interface ProjectDetailModalProps {
  open: boolean;
  item: Project | null;
  onCancel: () => void;
}

export default function ProjectDetailModal({ open, item, onCancel }: ProjectDetailModalProps) {
  if (!item) return null;

  return (
    <Modal
      open={open}
      title="项目详情"
      width={defaultModalWidth}
      destroyOnHidden
      onCancel={onCancel}
      footer={<Button onClick={onCancel}>关闭</Button>}
    >
      {/* 基本信息 */}
      <Divider titlePlacement="left" plain>基本信息</Divider>
      <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
        <Descriptions.Item label="项目编号">{item.projectNo}</Descriptions.Item>
        <Descriptions.Item label="项目名称">{item.projectName}</Descriptions.Item>
        <Descriptions.Item label="项目状态">
          <Tag color={PROJECT_STATUS_COLOR[item.projectStatus] || 'default'}>
            {PROJECT_STATUS_LABEL[item.projectStatus] || item.projectStatus}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="项目业主">{item.projectOwnerName || '-'}</Descriptions.Item>
        <Descriptions.Item label="所属项目结构" span={2}>
          {item.structureName || '无'}
        </Descriptions.Item>
        <Descriptions.Item label="项目描述" span={2}>
          {item.description || '暂无'}
        </Descriptions.Item>
        <Descriptions.Item label="备注" span={2}>
          {item.remark || '暂无'}
        </Descriptions.Item>
        <Descriptions.Item label="创建人">{item.createdBy}</Descriptions.Item>
        <Descriptions.Item label="创建时间">{item.createdAt}</Descriptions.Item>
      </Descriptions>

      {/* 项目图片 */}
      <Divider titlePlacement="left" plain>项目图片</Divider>
      <Card size="small" variant="borderless">
        {item.images && item.images.length > 0 ? (
          <Image.PreviewGroup>
            <div style={{ display: 'flex', gap: 8 }}>
              {item.images.map((img, index) => (
                <Image
                  key={index}
                  width={100}
                  height={100}
                  src={img}
                  alt={`项目图片${index + 1}`}
                  style={{ objectFit: 'cover', border: '1px solid #d9d9d9', borderRadius: 4 }}
                  fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAADDCAYAAADQvcBUAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAABmJLR0QA/wD/AP+gvaeTAAAACW9GRNMA"
                />
              ))}
            </div>
          </Image.PreviewGroup>
        ) : (
          <span style={{ color: '#999' }}>暂无图片</span>
        )}
      </Card>

      {/* 附件 */}
      <Divider titlePlacement="left" plain>附件</Divider>
      <Card size="small" variant="borderless">
        {item.attachments && item.attachments.length > 0 ? (
          <div>
            {item.attachments.map((file, index) => (
              <div key={index} style={{ marginBottom: 4 }}>
                <a href={file} target="_blank" rel="noopener noreferrer">{file}</a>
              </div>
            ))}
          </div>
        ) : (
          <span style={{ color: '#999' }}>暂无附件</span>
        )}
      </Card>
    </Modal>
  );
}