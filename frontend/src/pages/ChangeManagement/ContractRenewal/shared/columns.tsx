import { Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { ContractRenewal, WorkflowStatus } from '../../../types';
import { RENEWAL_TYPE_MAP, STATUS_MAP } from './constants';

export const getColumns = (
  onEdit: (record: ContractRenewal) => void,
  onView: (record: ContractRenewal) => void,
  onDelete: (record: ContractRenewal) => void
): ColumnsType<ContractRenewal> => [
  { title: '续签编号', dataIndex: 'renewalNo', key: 'renewalNo', width: 140 },
  { title: '关联合同编号', dataIndex: 'contractNo', key: 'contractNo', width: 140 },
  { title: '关联合同名称', dataIndex: 'contractName', key: 'contractName', width: 200, ellipsis: true },
  { title: '续签类型', dataIndex: 'renewalType', key: 'renewalType', width: 100, render: (text: string) => {
    const item = RENEWAL_TYPE_MAP[text];
    return item ? <Tag color={item.color}>{item.label}</Tag> : text;
  }},
  { title: '原合同结束日期', dataIndex: 'originalEndDate', key: 'originalEndDate', width: 120 },
  { title: '续签期限', key: 'renewalPeriod', width: 100, render: (_: unknown, record: ContractRenewal) => `${record.renewalPeriod}${record.renewalUnit === 'year' ? '年' : '个月'}` },
  { title: '续签后结束日期', dataIndex: 'newEndDate', key: 'newEndDate', width: 120 },
  { title: '单据状态', dataIndex: 'status', key: 'status', width: 100, render: (s: WorkflowStatus) => {
    const item = STATUS_MAP[s];
    return item ? <Tag color={item.color}>{item.label}</Tag> : s;
  }},
  { title: '操作', key: 'action', width: 200, render: (_: unknown, record: ContractRenewal) => {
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
