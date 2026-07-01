/**
 * 补充协议详情弹窗
 */

import { useEffect, useState } from 'react';
import { Modal, Descriptions, Tag, Card, Spin, DatePicker, Button, Space, App } from 'antd';
import dayjs from 'dayjs';
import type { SupplementaryContract } from '../../../types';
import { useSupplementaryContractStore } from '../../../stores/supplementaryContractStore';
import { SUPPLEMENTARY_STATUS_MAP } from '../shared/constants';

interface SupplementaryContractModalProps {
  open: boolean;
  supplementaryId?: string;
  supplementary?: SupplementaryContract;
  onCancel: () => void;
  onSignComplete?: () => void;
}

export default function SupplementaryContractModal({
  open,
  supplementaryId,
  supplementary,
  onCancel,
  onSignComplete,
}: SupplementaryContractModalProps) {
  const { currentSupplementary, listLoading, mutationLoading, fetchSupplementaryById, completeSign } = useSupplementaryContractStore();
  const { message } = App.useApp();
  const [signDate, setSignDate] = useState<dayjs.Dayjs | null>(null);

  useEffect(() => {
    if (open && supplementaryId) {
      fetchSupplementaryById(supplementaryId);
    }
    if (!open) {
      setSignDate(null);
    }
  }, [open, supplementaryId, fetchSupplementaryById]);

  const data = supplementary || currentSupplementary;

  // 格式化金额
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  // 渲染变更金额（正数蓝色，负数红色）
  const renderChangeAmount = (amount: number) => {
    const color = amount >= 0 ? '#1890ff' : '#ff4d4f';
    const sign = amount >= 0 ? '+' : '';
    return (
      <span style={{ color, fontWeight: 500 }}>
        {sign}{formatAmount(Math.abs(amount))}
      </span>
    );
  };

  // 签章处理
  const handleSign = async () => {
    if (!data || !signDate) {
      message.warning('请选择签订日期');
      return;
    }
    try {
      await completeSign(data.id, signDate.format('YYYY-MM-DD'));
      message.success('签章成功');
      onSignComplete?.();
    } catch {
      message.error('签章失败');
    }
  };

  if (listLoading || !data) {
    return (
      <Modal
        open={open}
        onCancel={onCancel}
        footer={null}
        width={800}
      >
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
          <Spin size="large" />
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      footer={null}
      width={900}
      title="补充协议详情"
    >
      {/* 基本信息 */}
      <Card title="基本信息" style={{ marginBottom: 16 }}>
        <Descriptions column={3} bordered size="small">
          <Descriptions.Item label="协议编号">{data.contractNo}</Descriptions.Item>
          <Descriptions.Item label="协议名称">{data.contractName}</Descriptions.Item>
          <Descriptions.Item label="状态">
            <Tag color={SUPPLEMENTARY_STATUS_MAP[data.status]?.color}>
              {SUPPLEMENTARY_STATUS_MAP[data.status]?.label}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="主合同编号">{data.mainContractNo}</Descriptions.Item>
          <Descriptions.Item label="主合同名称">{data.mainContractName}</Descriptions.Item>
          <Descriptions.Item label="关联变更单">{data.changeNo}</Descriptions.Item>
          <Descriptions.Item label="所属项目">{data.projectName || '-'}</Descriptions.Item>
          <Descriptions.Item label="签订日期">{data.signDate || '-'}</Descriptions.Item>
          <Descriptions.Item label="创建人">{data.createdBy}</Descriptions.Item>
        </Descriptions>
      </Card>

      {/* 变更信息 */}
      <Card title="变更信息" style={{ marginBottom: 16 }}>
        <Descriptions column={2} bordered size="small">
          <Descriptions.Item label="变更原因" span={2}>{data.changeReason}</Descriptions.Item>
          <Descriptions.Item label="变更前金额（元）">
            <span style={{ fontWeight: 500 }}>{formatAmount(data.beforeAmount)}</span>
          </Descriptions.Item>
          <Descriptions.Item label="变更金额（元）">
            {renderChangeAmount(data.changeAmount)}
          </Descriptions.Item>
          <Descriptions.Item label="变更后金额（元）">
            <span style={{ fontWeight: 500 }}>{formatAmount(data.afterAmount)}</span>
          </Descriptions.Item>
          <Descriptions.Item label="变更条款说明">
            {data.changeClause || '暂无'}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      {/* 协议正文 */}
      <Card title="协议正文" style={{ marginBottom: 16 }}>
        {data.content ? (
          <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>{data.content}</div>
        ) : (
          <div style={{ color: '#999', textAlign: 'center', padding: 40 }}>暂无协议正文</div>
        )}
      </Card>

      {/* 附件 */}
      <Card title="附件" style={{ marginBottom: 16 }}>
        {data.attachments && data.attachments.length > 0 ? (
          <div>附件列表</div>
        ) : (
          <div style={{ color: '#999', textAlign: 'center', padding: 20 }}>暂无附件</div>
        )}
      </Card>

      {/* 签章操作 */}
      {data.status === 'pending_sign' && (
        <Card title="签章">
          <Space>
            <span>签订日期：</span>
            <DatePicker
              value={signDate}
              onChange={setSignDate}
              format="YYYY-MM-DD"
              style={{ width: 200 }}
              disabledDate={(current) => current && current > dayjs().endOf('day')}
            />
            <Button
              type="primary"
              loading={mutationLoading}
              onClick={handleSign}
            >
              确认签章
            </Button>
          </Space>
        </Card>
      )}
    </Modal>
  );
}
