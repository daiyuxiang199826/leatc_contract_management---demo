/**
 * 审批记录组件
 * 用于展示审批流程记录
 */
import React from 'react';
import { Timeline, Tag, Empty } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import type { ApprovalRecord } from '../../../types';

interface ApprovalRecordListProps {
  records?: ApprovalRecord[];
  createdAt?: string;
  createdBy?: string;
  submittedAt?: string;
  submittedBy?: string;
  approvedAt?: string;
  rejectedAt?: string;
}

export default function ApprovalRecordList({
  records,
  createdAt,
  createdBy,
  submittedAt,
  submittedBy,
  approvedAt,
  rejectedAt,
}: ApprovalRecordListProps) {
  // 如果有自定义审批记录，使用自定义记录
  if (records && records.length > 0) {
    const timelineItems = records.map((record) => {
      let icon;
      let color;
      if (record.result === 'approved') {
        icon = <CheckCircleOutlined style={{ color: '#52c41a' }} />;
        color = 'green';
      } else if (record.result === 'rejected') {
        icon = <CloseCircleOutlined style={{ color: '#ff4d4f' }} />;
        color = 'red';
      } else {
        icon = <ClockCircleOutlined style={{ color: '#1890ff' }} />;
        color = 'blue';
      }

      return {
        dot: icon,
        content: (
          <div>
            <div style={{ marginBottom: 4 }}>
              <Tag color={color}>{record.nodeName}</Tag>
              <span style={{ marginLeft: 8 }}>{record.approverName}</span>
            </div>
            <div style={{ color: '#666', fontSize: 12 }}>
              {record.approveTime}
            </div>
            {record.opinion && (
              <div style={{ marginTop: 8, padding: '8px 12px', background: '#f5f5f5', borderRadius: 4 }}>
                审批意见：{record.opinion}
              </div>
            )}
          </div>
        ),
      };
    });

    return (
      <div style={{ padding: 24 }}>
        <Timeline items={timelineItems} />
      </div>
    );
  }

  // 否则使用简化的审批记录（基于状态推断）
  const timelineItems: Array<{ content: React.ReactNode }> = [];

  // 创建记录
  if (createdAt && createdBy) {
    timelineItems.push({
      content: (
        <div>
          <div style={{ marginBottom: 4 }}>
            <Tag color="default">创建</Tag>
            <span style={{ marginLeft: 8 }}>{createdBy}</span>
          </div>
          <div style={{ color: '#666', fontSize: 12 }}>{createdAt}</div>
        </div>
      ),
    });
  }

  // 提交审批
  if (submittedAt && submittedBy) {
    timelineItems.push({
      content: (
        <div>
          <div style={{ marginBottom: 4 }}>
            <Tag color="processing">提交审批</Tag>
            <span style={{ marginLeft: 8 }}>{submittedBy}</span>
          </div>
          <div style={{ color: '#666', fontSize: 12 }}>{submittedAt}</div>
        </div>
      ),
    });
  }

  // 审批通过
  if (approvedAt) {
    timelineItems.push({
      content: (
        <div>
          <div style={{ marginBottom: 4 }}>
            <Tag color="success">审批通过</Tag>
          </div>
          <div style={{ color: '#666', fontSize: 12 }}>{approvedAt}</div>
        </div>
      ),
    });
  }

  // 审批驳回
  if (rejectedAt) {
    timelineItems.push({
      content: (
        <div>
          <div style={{ marginBottom: 4 }}>
            <Tag color="error">审批驳回</Tag>
          </div>
          <div style={{ color: '#666', fontSize: 12 }}>{rejectedAt}</div>
        </div>
      ),
    });
  }

  if (timelineItems.length === 0) {
    return (
      <div style={{ padding: 24 }}>
        <Empty description="暂无审批记录" />
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Timeline items={timelineItems} />
    </div>
  );
}
