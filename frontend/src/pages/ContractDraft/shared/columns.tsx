/**
 * 合同起草模块 - 表格列配置
 */

import React from 'react';
import { Button, Space, Tag, Popconfirm } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Contract, ContractStatus } from '../../../types';
import { CONTRACT_STATUS_MAP } from './constants';

// 价格类型配置
const PRICE_TYPE_CONFIG: Record<string, { label: string; color: string }> = {
  total: { label: '总价', color: 'purple' },
  unit: { label: '单价', color: 'cyan' },
  rate: { label: '费率', color: 'orange' },
};

// 操作回调类型
interface ColumnActions {
  onEditContent: (id: string) => void;
  onDelete: (id: string) => void;
  onStartApproval: (id: string) => void;
}

// 获取表格列配置
export function getColumns(actions: ColumnActions): ColumnsType<Contract> {
  return [
    {
      title: '合同编号',
      dataIndex: 'contractNo',
      key: 'contractNo',
      width: 140,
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
      title: '所属项目',
      dataIndex: 'projectName',
      key: 'projectName',
      width: 120,
      ellipsis: true,
      render: (v: string) => v || '-',
    },
    {
      title: '创建人',
      dataIndex: 'createdBy',
      key: 'createdBy',
      width: 100,
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 160,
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
    {
      title: '字数',
      dataIndex: 'contentWordCount',
      key: 'contentWordCount',
      width: 80,
      render: (v: number) => v || 0,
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

        // 起草中状态：编辑正文、删除
        if (record.status === 'drafting') {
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
        }

        // 待发起状态：发起审批、编辑正文
        if (record.status === 'pending_approval') {
          actionsList.push(
            <Button
              key="startApproval"
              type="link"
              size="small"
              onClick={() => actions.onStartApproval(record.id)}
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
        }

        return <Space size={0}>{actionsList}</Space>;
      },
    },
  ];
}