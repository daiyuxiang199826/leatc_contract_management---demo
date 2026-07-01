import { Table, Tag } from 'antd';
import type { ProcessRecord } from '@/types';

interface OperationLogProps {
  records: ProcessRecord[];
}

const STATUS_TAG_CONFIG: Record<string, { color: string; text: string }> = {
  submitted: { color: 'success', text: '已提交' },
  viewed: { color: 'processing', text: '已查看' },
  unviewed: { color: 'default', text: '未查看' },
};

export function OperationLog({ records }: OperationLogProps) {
  // 合并单元格逻辑
  const columns = [
    {
      title: '序号',
      dataIndex: 'nodeIndex',
      key: 'nodeIndex',
      width: 60,
      onCell: (_: ProcessRecord, index: number) => {
        const value = records[index].nodeIndex;
        if (index === 0 || records[index - 1].nodeIndex !== value) {
          const count = records.filter(r => r.nodeIndex === value).length;
          return { rowSpan: count };
        }
        return { rowSpan: 0 };
      },
    },
    {
      title: '节点名称',
      dataIndex: 'nodeName',
      key: 'nodeName',
      width: 120,
      onCell: (_: ProcessRecord, index: number) => {
        const nodeIndex = records[index].nodeIndex;
        if (index === 0 || records[index - 1].nodeIndex !== nodeIndex) {
          const count = records.filter(r => r.nodeIndex === nodeIndex).length;
          return { rowSpan: count };
        }
        return { rowSpan: 0 };
      },
    },
    {
      title: '操作人',
      dataIndex: 'operator',
      key: 'operator',
      width: 100,
    },
    {
      title: '操作状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const config = STATUS_TAG_CONFIG[status] || { color: 'default', text: status };
        return <Tag color={config.color}>{config.text}</Tag>;
      },
    },
    {
      title: '接收时间',
      dataIndex: 'receiveTime',
      key: 'receiveTime',
      width: 160,
    },
    {
      title: '操作时间',
      dataIndex: 'operateTime',
      key: 'operateTime',
      width: 160,
      render: (time: string) => time || '-',
    },
    {
      title: '操作耗时',
      dataIndex: 'duration',
      key: 'duration',
      width: 120,
      render: (duration: string) => duration || '-',
    },
  ];

  return (
    <Table
      className="detail-table"
      columns={columns}
      dataSource={records}
      rowKey="id"
      pagination={false}
      size="small"
      bordered
    />
  );
}