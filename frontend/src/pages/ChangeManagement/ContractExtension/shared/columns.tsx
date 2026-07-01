import { Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { ContractExtension, WorkflowStatus } from '../../../types';
import { STATUS_MAP } from './constants';

export const getColumns = (
  onEdit: (record: ContractExtension) => void,
  onView: (record: ContractExtension) => void,
  onDelete: (record: ContractExtension) => void
): ColumnsType<ContractExtension> => [
  { title: '顺延编号', dataIndex: 'extensionNo', key: 'extensionNo', width: 140 },
  { title: '关联合同编号', dataIndex: 'contractNo', key: 'contractNo', width: 140 },
  { title: '关联合同名称', dataIndex: 'contractName', key: 'contractName', width: 200, ellipsis: true },
  { title: '顺延原因摘要', dataIndex: 'extensionReason', key: 'extensionReason', width: 200, ellipsis: true },
  { title: '原结束日期', dataIndex: 'originalEndDate', key: 'originalEndDate', width: 120 },
  { title: '顺延天数', dataIndex: 'extensionDays', key: 'extensionDays', width: 100, render: (v: number) => `${v}天` },
  { title: '顺延后结束日期', dataIndex: 'newEndDate', key: 'newEndDate', width: 120 },
  { title: '是否影响付款计划', dataIndex: 'affectPaymentPlan', key: 'affectPaymentPlan', width: 140, render: (v: boolean) => <Tag color={v ? 'orange' : 'default'}>{v ? '是' : '否'}</Tag> },
  { title: '单据状态', dataIndex: 'status', key: 'status', width: 100, render: (s: WorkflowStatus) => {
    const item = STATUS_MAP[s];
    return item ? <Tag color={item.color}>{item.label}</Tag> : s;
  }},
  { title: '操作', key: 'action', width: 200, render: (_: unknown, record: ContractExtension) => {
    const canEdit = record.status === 'draft' || record.status === 'rejected';
    const canDelete = record.status === 'draft';
    return (
      <span>
        <a onClick={() => onView(record)}>查看</a>
        {canEdit && <span style={{ marginLeft: 8 }}><a onClick={() => onEdit(record)}>编辑</a></span>}
        {canDelete && <span style={{ marginLeft: 8 }}><a style={{ color: '#ff4d4f' }} onClick={() => onDelete(record)}>删除</a></span>}
      </span>
    );
  }},
];
