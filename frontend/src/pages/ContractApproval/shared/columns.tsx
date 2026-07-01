/**
 * 合同审批模块 - 表格列配置
 */

import React from 'react';
import { Button, Space, Tag, Popconfirm } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Contract, ContractStatus } from '../../../types';
import { CONTRACT_STATUS_MAP, PAYMENT_TYPE_COLOR, PAYMENT_TYPE_LABEL } from './constants';

// 操作回调类型
interface ColumnActions {
  onDetail: (id: string) => void;
  onEdit: (id: string) => void;
  onEditContent: (id: string) => void;
  onDelete: (id: string) => void;
  onWithdraw: (id: string) => void;
}

// 价格类型配置
const PRICE_TYPE_CONFIG: Record<string, { label: string; color: string }> = {
  total: { label: '总价', color: 'purple' },
  unit: { label: '单价', color: 'cyan' },
  rate: { label: '费率', color: 'orange' },
};

// 格式化金额显示
function getAmountDisplay(record: Contract) {
  const { amount } = record;
  if (amount.priceType === 'total' && amount.signAmount) {
    return `¥${amount.signAmount.toLocaleString()}`;
  }
  if (amount.priceType === 'unit' && amount.unitPrice) {
    return `¥${amount.unitPrice}/${amount.measureUnit || '单位'}`;
  }
  if (amount.priceType === 'rate' && amount.feeRate) {
    return `${amount.feeRate}%`;
  }
  return '-';
}

// 获取表格列配置
export function getColumns(actions: ColumnActions): ColumnsType<Contract> {
  return [
    {
      title: '合同编号',
      dataIndex: 'contractNo',
      key: 'contractNo',
      width: 140,
      render: (text: string, record: Contract) => (
        <a onClick={() => actions.onDetail(record.id)}>{text}</a>
      ),
    },
    {
      title: '合同名称',
      dataIndex: 'contractName',
      key: 'contractName',
      width: 200,
      ellipsis: true,
    },
    {
      title: '合同类型',
      dataIndex: 'contractType',
      key: 'contractType',
      width: 100,
    },
    {
      title: '收付款类型',
      dataIndex: 'paymentType',
      key: 'paymentType',
      width: 100,
      render: (v: 'receipt' | 'payment') => (
        <Tag color={PAYMENT_TYPE_COLOR[v]}>{PAYMENT_TYPE_LABEL[v]}</Tag>
      ),
    },
    {
      title: '价格类型',
      dataIndex: 'priceType',
      key: 'priceType',
      width: 80,
      render: (v: string) => (
        <Tag color={PRICE_TYPE_CONFIG[v]?.color || 'default'}>
          {PRICE_TYPE_CONFIG[v]?.label || v}
        </Tag>
      ),
    },
    {
      title: '签约方',
      dataIndex: 'parties',
      key: 'parties',
      width: 150,
      ellipsis: true,
      render: (parties: Contract['parties']) =>
        parties.find(p => p.role === 'partyB')?.unitName || '-',
    },
    {
      title: '所属项目',
      dataIndex: 'projectName',
      key: 'projectName',
      width: 120,
      ellipsis: true,
      render: (v: string) => v || '-',
    },
    {
      title: '合同金额',
      key: 'amount',
      width: 140,
      align: 'right' as const,
      render: (_: unknown, record: Contract) => getAmountDisplay(record),
    },
    {
      title: '签订日期',
      dataIndex: 'signDate',
      key: 'signDate',
      width: 110,
      render: (v: string) => v || '-',
    },
    {
      title: '生效日期',
      dataIndex: 'effectDate',
      key: 'effectDate',
      width: 110,
      render: (v: string) => v || '-',
    },
    {
      title: '结束日期',
      dataIndex: 'endDate',
      key: 'endDate',
      width: 110,
      render: (v: string) => v || '-',
    },
    // 单据状态列放在操作列之前（最后一列）
    {
      title: '单据状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (v: ContractStatus) => (
        <Tag color={CONTRACT_STATUS_MAP[v].color}>{CONTRACT_STATUS_MAP[v].label}</Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_: unknown, record: Contract) => {
        const actionsList: React.ReactNode[] = [];

        // 详情按钮 - 所有状态都显示
        actionsList.push(
          <Button
            key="detail"
            type="link"
            size="small"
            onClick={() => actions.onDetail(record.id)}
          >
            详情
          </Button>
        );

        // 根据状态显示不同操作按钮
        if (record.status === 'pending_approval') {
          // 待发起：发起审批、编辑正文
          actionsList.push(
            <Button
              key="startApproval"
              type="link"
              size="small"
              onClick={() => actions.onEdit(record.id)}
            >
              发起审批
            </Button>
          );
          actionsList.push(
            <Button
              key="editContent"
              type="link"
              size="small"
              onClick={() => actions.onEditContent(record.id)}
            >
              编辑正文
            </Button>
          );
        } else if (record.status === 'draft' || record.status === 'rejected') {
          // 草稿/已驳回：编辑、删除
          actionsList.push(
            <Button
              key="edit"
              type="link"
              size="small"
              onClick={() => actions.onEdit(record.id)}
            >
              编辑
            </Button>
          );
          actionsList.push(
            <Popconfirm
              key="deleteConfirm"
              title="确认删除"
              description="删除后无法恢复"
              okText="确定"
              cancelText="取消"
              onConfirm={() => actions.onDelete(record.id)}
            >
              <Button type="link" size="small" danger>
                删除
              </Button>
            </Popconfirm>
          );
        } else if (record.status === 'pending') {
          // 审批中：撤回
          actionsList.push(
            <Popconfirm
              key="withdrawConfirm"
              title="确认撤回"
              description="撤回后变为草稿"
              okText="确定"
              cancelText="取消"
              onConfirm={() => actions.onWithdraw(record.id)}
            >
              <Button type="link" size="small">
                撤回
              </Button>
            </Popconfirm>
          );
        }

        return <Space size={0}>{actionsList}</Space>;
      },
    },
  ];
}