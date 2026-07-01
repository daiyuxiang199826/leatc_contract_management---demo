// 投标保证金退还表格列配置

import { Button, Space, Tag, Popconfirm } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { DepositRefund } from '../../../../types';
import { REFUND_STATUS_MAP } from './constants';
import { useNavigate } from 'react-router-dom';

export function getBiddingDepositRefundColumns(onRefund: (item: DepositRefund) => void, onForceComplete: (item: DepositRefund) => void): ColumnsType<DepositRefund> {
  const navigate = useNavigate();
  
  return [
    { title: '退还编号', dataIndex: 'refundNo', key: 'refundNo', width: 140, render: (text: string, record: DepositRefund) => <a onClick={() => navigate(`/contract/bidding/deposit-refund/detail/${record.id}`)}>{text}</a> },
    { title: '所属招标项目', dataIndex: 'biddingDocumentName', key: 'biddingDocumentName', width: 200, ellipsis: true },
    { title: '投标单位', dataIndex: 'unitName', key: 'unitName', width: 180, ellipsis: true },
    { title: '递交金额(元)', dataIndex: 'submittedAmount', key: 'submittedAmount', width: 120, render: (v: number) => v?.toLocaleString() },
    { title: '已退金额(元)', dataIndex: 'refundedAmount', key: 'refundedAmount', width: 120, render: (v: number) => v?.toLocaleString() },
    { title: '可退金额(元)', dataIndex: 'refundableAmount', key: 'refundableAmount', width: 120, render: (v: number) => v?.toLocaleString() },
    { title: '退还状态', dataIndex: 'refundStatus', key: 'refundStatus', width: 90, render: (s: string) => { const item = REFUND_STATUS_MAP[s]; return item ? <Tag color={item.color}>{item.label}</Tag> : s; } },
    { title: '操作', key: 'action', width: 240, render: (_: unknown, record: DepositRefund) => (
      <Space>
        <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/contract/bidding/deposit-refund/detail/${record.id}`)}>退还详情</Button>
        {record.refundStatus !== 'refunded' && (
          <>
            <Button type="link" onClick={() => onRefund(record)}>退还登记</Button>
            <Popconfirm title="确认强制完成" description="确定要强制完成吗？" onConfirm={() => onForceComplete(record)} okText="确认" cancelText="取消">
              <Button type="link" danger>强制完成</Button>
            </Popconfirm>
          </>
        )}
      </Space>
    )},
  ];
}
