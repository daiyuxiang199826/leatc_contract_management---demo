import { Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { ContractStatusAdjust, WorkflowStatus } from '../../../types';
import { CONTRACT_STATUS_MAP, STATUS_MAP } from './constants';

export const getColumns = (
  onEdit: (record: ContractStatusAdjust) => void,
  onView: (record: ContractStatusAdjust) => void,
  onDelete: (record: ContractStatusAdjust) => void
): ColumnsType<ContractStatusAdjust> => [
  { title: '调整编号', dataIndex: 'adjustNo', key: 'adjustNo', width: 140 },
  { title: '关联合同编号', dataIndex: 'contractNo', key: 'contractNo', width: 140 },
  { title: '关联合同名称', dataIndex: 'contractName', key: 'contractName', width: 200, ellipsis: true },
  { title: '当前合同状态', dataIndex: 'currentStatus', key: 'currentStatus', width: 120, render: (v: string) => {
    const item = CONTRACT_STATUS_MAP[v];
    return item ? <Tag color={item.color}>{item.label}</Tag> : v;
  }},
  { title: '调整为状态', dataIndex: 'newStatus', key: 'newStatus', width: 120, render: (v: string) => {
    const item = CONTRACT_STATUS_MAP[v];
    return item ? <Tag color={item.color}>{item.label}</Tag> : v;
  }},
  { title: '调整原因摘要', dataIndex: 'adjustReason', key: 'adjustReason', width: 200, ellipsis: true },
  { title: '单据状态', dataIndex: 'status', key: 'status', width: 100, render: (s: WorkflowStatus) => {
    const item = STATUS_MAP[s];
    return item ? <Tag color={item.color}>{item.label}</Tag> : s;
  }},
  { title: '操作', key: 'action', width: 200, render: (_: unknown, record: ContractStatusAdjust) => {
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
