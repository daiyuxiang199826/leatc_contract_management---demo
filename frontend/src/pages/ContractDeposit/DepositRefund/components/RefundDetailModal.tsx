import { Modal, Descriptions, Tag, Upload } from 'antd';
import type { PerformanceDepositRefund } from '@/types';
import {
  REFUND_STATUS_MAP,
  REFUND_STATUS_COLOR,
  REFUND_METHOD_MAP,
} from '../shared/constants';

interface RefundDetailModalProps {
  open: boolean;
  data: PerformanceDepositRefund | null;
  onCancel: () => void;
}

export default function RefundDetailModal({
  open,
  data,
  onCancel,
}: RefundDetailModalProps) {
  // 金额格式化
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <Modal
      title="退还详情"
      open={open}
      onCancel={onCancel}
      width={800}
      footer={null}
      destroyOnHidden
    >
      <Descriptions column={2} bordered size="small">
        <Descriptions.Item label="退还编号">{data?.refundNo}</Descriptions.Item>
        <Descriptions.Item label="退还状态">
          <Tag color={REFUND_STATUS_COLOR[data?.status || 'none']}>
            {REFUND_STATUS_MAP[data?.status || 'none']}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="关联合同编号">{data?.contractNo}</Descriptions.Item>
        <Descriptions.Item label="关联合同名称">{data?.contractName}</Descriptions.Item>
        <Descriptions.Item label="所属项目">{data?.projectName || '-'}</Descriptions.Item>
        <Descriptions.Item label="签约方（乙方）">{data?.partyB}</Descriptions.Item>
        <Descriptions.Item label="履约保证金（元）">
          {formatAmount(data?.contractDepositAmount || 0)}
        </Descriptions.Item>
        <Descriptions.Item label="已收取金额（元）">
          {formatAmount(data?.collectedAmount || 0)}
        </Descriptions.Item>
        <Descriptions.Item label="已退金额（元）">
          {formatAmount(data?.refundedAmount || 0)}
        </Descriptions.Item>
        <Descriptions.Item label="可退金额（元）">
          {formatAmount(data?.availableRefundAmount || 0)}
        </Descriptions.Item>
        <Descriptions.Item label="本次退还金额（元）">
          {formatAmount(data?.currentRefundAmount || 0)}
        </Descriptions.Item>
        <Descriptions.Item label="退还日期">
          {data?.refundDate || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="退还方式" span={2}>
          {REFUND_METHOD_MAP[data?.refundMethod || 'bank_transfer']}
        </Descriptions.Item>
        <Descriptions.Item label="退还账号信息" span={2}>
          {data?.refundAccount || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="退还说明" span={2}>
          {data?.refundRemark || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="附件" span={2}>
          {data?.attachments && data.attachments.length > 0 ? (
            <Upload
              fileList={data.attachments.map((url, index) => ({
                uid: `${index}`,
                name: url,
                status: 'done',
                url,
              }))}
              listType="text"
              showUploadList={{ showRemoveIcon: false }}
            />
          ) : (
            '-'
          )}
        </Descriptions.Item>
        <Descriptions.Item label="创建人">{data?.createdBy}</Descriptions.Item>
        <Descriptions.Item label="创建时间">{data?.createdAt}</Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}