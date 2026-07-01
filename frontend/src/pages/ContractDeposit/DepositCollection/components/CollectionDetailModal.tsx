import { Modal, Descriptions, Tag, Upload } from 'antd';
import type { PerformanceDepositCollection } from '@/types';
import {
  COLLECTION_STATUS_MAP,
  COLLECTION_STATUS_COLOR,
  COLLECTION_METHOD_MAP,
} from '../shared/constants';

interface CollectionDetailModalProps {
  open: boolean;
  data: PerformanceDepositCollection | null;
  onCancel: () => void;
}

export default function CollectionDetailModal({
  open,
  data,
  onCancel,
}: CollectionDetailModalProps) {
  // 金额格式化
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <Modal
      title="收取详情"
      open={open}
      onCancel={onCancel}
      width={700}
      footer={null}
      destroyOnHidden
    >
      <Descriptions column={2} bordered size="small">
        <Descriptions.Item label="收取编号">{data?.collectionNo}</Descriptions.Item>
        <Descriptions.Item label="收取状态">
          <Tag color={COLLECTION_STATUS_COLOR[data?.status || 'pending']}>
            {COLLECTION_STATUS_MAP[data?.status || 'pending']}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="关联合同编号">{data?.contractNo}</Descriptions.Item>
        <Descriptions.Item label="关联合同名称">{data?.contractName}</Descriptions.Item>
        <Descriptions.Item label="签约方（乙方）" span={2}>
          {data?.partyB}
        </Descriptions.Item>
        <Descriptions.Item label="合同约定保证金金额（元）">
          {formatAmount(data?.contractDepositAmount || 0)}
        </Descriptions.Item>
        <Descriptions.Item label="实际收取金额（元）">
          {formatAmount(data?.actualCollectionAmount || 0)}
        </Descriptions.Item>
        <Descriptions.Item label="收取日期">
          {data?.collectionDate || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="收取方式">
          {COLLECTION_METHOD_MAP[data?.collectionMethod || 'bank_transfer']}
        </Descriptions.Item>
        <Descriptions.Item label="收款账号" span={2}>
          {data?.collectionAccount || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="收取说明" span={2}>
          {data?.collectionRemark || '-'}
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