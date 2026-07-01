import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Button, Descriptions, Tag, Tabs, Card, Spin, Space, App, Timeline, Popconfirm,
} from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined, EyeOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { useContractChangeStore } from '../../../stores/contractChangeStore';
import { useSupplementaryContractStore } from '../../../stores/supplementaryContractStore';
import { PRICE_TYPE_MAP, STATUS_MAP } from './shared/constants';
import { formatAmount, renderChangeAmount } from './shared/columns';
import SupplementaryContractModal from '../../ContractApproval/components/SupplementaryContractModal';
import type { SupplementaryContract } from '../../../types';

export default function ContractChangeDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentChange, listLoading, fetchContractChangeById, removeContractChange, withdrawChange, approveChange, rejectChange } = useContractChangeStore();
  const { fetchSupplementaryByChangeId } = useSupplementaryContractStore();
  const { message } = App.useApp();
  const [isOperating, setIsOperating] = useState(false);
  const [supplementary, setSupplementary] = useState<SupplementaryContract | null>(null);
  const [supplementaryLoading, setSupplementaryLoading] = useState(false);
  const [supplementaryModalOpen, setSupplementaryModalOpen] = useState(false);

  useEffect(() => {
    if (id) {
      fetchContractChangeById(id);
    }
  }, [id, fetchContractChangeById]);

  // 加载关联的补充协议
  useEffect(() => {
    if (currentChange && currentChange.status === 'completed') {
      setSupplementaryLoading(true);
      fetchSupplementaryByChangeId(currentChange.id).then(data => {
        setSupplementary(data);
        setSupplementaryLoading(false);
      });
    }
  }, [currentChange, fetchSupplementaryByChangeId]);

  // 删除
  const handleDelete = async () => {
    if (!id) return;
    setIsOperating(true);
    try {
      await removeContractChange(id);
      message.success('删除成功');
      navigate('/contract/change');
    } catch {
      message.error('删除失败');
    } finally {
      setIsOperating(false);
    }
  };

  // 撤回
  const handleWithdraw = async () => {
    if (!id) return;
    setIsOperating(true);
    try {
      await withdrawChange(id);
      message.success('撤回成功');
      fetchContractChangeById(id);
    } catch {
      message.error('撤回失败');
    } finally {
      setIsOperating(false);
    }
  };

  // 审批通过
  const handleApprove = async () => {
    if (!id) return;
    setIsOperating(true);
    try {
      await approveChange(id);
      message.success('审批通过，已自动生成补充协议');
      fetchContractChangeById(id);
    } catch {
      message.error('审批失败');
    } finally {
      setIsOperating(false);
    }
  };

  // 审批退回
  const handleReject = async () => {
    if (!id) return;
    setIsOperating(true);
    try {
      await rejectChange(id);
      message.success('已退回');
      fetchContractChangeById(id);
    } catch {
      message.error('退回失败');
    } finally {
      setIsOperating(false);
    }
  };

  if (listLoading || !currentChange) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 48px)' }}>
        <Spin size="large" />
      </div>
    );
  }

  const canEdit = currentChange.status === 'draft' || currentChange.status === 'rejected';
  const canDelete = currentChange.status === 'draft';
  const canWithdraw = currentChange.status === 'pending';
  const canApprove = currentChange.status === 'pending';

  return (
    <div style={{ padding: 24, background: '#fff', minHeight: 'calc(100vh - 48px)' }}>
      {/* 顶部操作栏 */}
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/change')}>返回列表</Button>
        <div style={{ fontSize: 16, fontWeight: 500 }}>合同变更详情</div>
        <Space>
          {canEdit && (
            <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/contract/change/edit/${id}`)}>
              编辑
            </Button>
          )}
          {canApprove && (
            <>
              <Popconfirm
                title="确认审批通过"
                description="审批通过后将自动生成补充协议"
                onConfirm={handleApprove}
                okText="确认"
                cancelText="取消"
              >
                <Button type="primary" icon={<CheckCircleOutlined />} loading={isOperating}>审批通过</Button>
              </Popconfirm>
              <Popconfirm
                title="确认退回"
                description="退回后可重新编辑提交"
                onConfirm={handleReject}
                okText="确认"
                cancelText="取消"
              >
                <Button danger icon={<CloseCircleOutlined />} loading={isOperating}>审批退回</Button>
              </Popconfirm>
            </>
          )}
          {canWithdraw && (
            <Popconfirm
              title="确认撤回"
              description="撤回后可重新编辑提交"
              onConfirm={handleWithdraw}
              okText="确认"
              cancelText="取消"
            >
              <Button loading={isOperating}>撤回</Button>
            </Popconfirm>
          )}
          {canDelete && (
            <Popconfirm
              title="确认删除"
              description="删除后无法恢复"
              onConfirm={handleDelete}
              okText="确认"
              cancelText="取消"
            >
              <Button danger icon={<DeleteOutlined />} loading={isOperating}>删除</Button>
            </Popconfirm>
          )}
        </Space>
      </div>

      {/* 基本信息 */}
      <Card title="基本信息" style={{ marginBottom: 24 }}>
        <Descriptions column={3} bordered size="small">
          <Descriptions.Item label="变更编号">{currentChange.changeNo}</Descriptions.Item>
          <Descriptions.Item label="关联合同编号">
            <Button type="link" onClick={() => navigate(`/contract/approval/detail/${currentChange.contractId}`)} style={{ padding: 0 }}>
              {currentChange.contractNo}
            </Button>
          </Descriptions.Item>
          <Descriptions.Item label="关联合同名称">{currentChange.contractName}</Descriptions.Item>
          <Descriptions.Item label="所属项目">{currentChange.projectName || '-'}</Descriptions.Item>
          <Descriptions.Item label="价格类型">
            <Tag color={PRICE_TYPE_MAP[currentChange.priceType]?.color}>
              {PRICE_TYPE_MAP[currentChange.priceType]?.label}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="单据状态">
            <Tag color={STATUS_MAP[currentChange.status]?.color}>
              {STATUS_MAP[currentChange.status]?.label}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="变更申请日期">{currentChange.changeDate}</Descriptions.Item>
          <Descriptions.Item label="创建人">{currentChange.createdBy}</Descriptions.Item>
          <Descriptions.Item label="创建时间">{currentChange.createdAt}</Descriptions.Item>
        </Descriptions>
      </Card>

      {/* 关联补充协议 */}
      {currentChange.status === 'completed' && (
        <Card title="关联补充协议" style={{ marginBottom: 24 }} loading={supplementaryLoading}>
          {supplementary ? (
            <Descriptions column={3} bordered size="small">
              <Descriptions.Item label="协议编号">
                <Button type="link" onClick={() => setSupplementaryModalOpen(true)} style={{ padding: 0 }}>
                  {supplementary.contractNo}
                </Button>
              </Descriptions.Item>
              <Descriptions.Item label="协议名称">{supplementary.contractName}</Descriptions.Item>
              <Descriptions.Item label="状态">
                <Tag color={supplementary.status === 'signed' ? 'success' : 'warning'}>
                  {supplementary.status === 'signed' ? '已签章' : '待签章'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="签订日期">{supplementary.signDate || '-'}</Descriptions.Item>
              <Descriptions.Item label="创建时间">{supplementary.createdAt}</Descriptions.Item>
              <Descriptions.Item label="">
                <Button type="link" icon={<EyeOutlined />} onClick={() => setSupplementaryModalOpen(true)}>
                  查看详情
                </Button>
              </Descriptions.Item>
            </Descriptions>
          ) : (
            <div style={{ color: '#999', textAlign: 'center', padding: 20 }}>待生成</div>
          )}
        </Card>
      )}

      {/* Tab 详情 */}
      <Tabs
        items={[
          {
            key: 'info',
            label: '变更信息',
            children: (
              <Card>
                <Descriptions column={2} bordered size="small">
                  <Descriptions.Item label="变更原因" span={2}>{currentChange.changeReason}</Descriptions.Item>
                  <Descriptions.Item label="变更前合同金额（元）">
                    <span style={{ fontWeight: 500 }}>{formatAmount(currentChange.beforeAmount)}</span>
                  </Descriptions.Item>
                  <Descriptions.Item label="本次变更金额（元）">
                    {renderChangeAmount(currentChange.changeAmount)}
                  </Descriptions.Item>
                  <Descriptions.Item label="变更后合同金额（元）">
                    <span style={{ fontWeight: 500 }}>{formatAmount(currentChange.afterAmount)}</span>
                  </Descriptions.Item>
                  <Descriptions.Item label="变更条款说明">
                    {currentChange.changeClause || '暂无'}
                  </Descriptions.Item>
                </Descriptions>
              </Card>
            ),
          },
          {
            key: 'content',
            label: '合同正文',
            children: (
              <Card>
                {currentChange.content ? (
                  <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>{currentChange.content}</div>
                ) : (
                  <div style={{ color: '#999', textAlign: 'center', padding: 40 }}>暂无合同正文</div>
                )}
              </Card>
            ),
          },
          {
            key: 'attachments',
            label: '附件',
            children: (
              <Card>
                {currentChange.attachments && currentChange.attachments.length > 0 ? (
                  <div>附件列表</div>
                ) : (
                  <div style={{ color: '#999', textAlign: 'center', padding: 40 }}>暂无附件</div>
                )}
              </Card>
            ),
          },
          ...(currentChange.status === 'pending' || currentChange.status === 'completed' ? [{
            key: 'approval',
            label: '审批记录',
            children: (
              <Card>
                <Timeline
                  items={[
                    {
                      color: 'green',
                      content: (
                        <div>
                          <div style={{ fontWeight: 500 }}>提交审批</div>
                          <div style={{ color: '#666', fontSize: 12 }}>{currentChange.createdAt} - {currentChange.createdBy}</div>
                        </div>
                      ),
                    },
                    ...(currentChange.status === 'completed' ? [{
                      color: 'green',
                      content: (
                        <div>
                          <div style={{ fontWeight: 500 }}>审批通过</div>
                          <div style={{ color: '#666', fontSize: 12 }}>{currentChange.updatedAt}</div>
                        </div>
                      ),
                    }] : []),
                  ]}
                />
              </Card>
            ),
          }] : []),
        ]}
      />

      {/* 补充协议详情弹窗 */}
      <SupplementaryContractModal
        open={supplementaryModalOpen}
        supplementary={supplementary || undefined}
        onCancel={() => setSupplementaryModalOpen(false)}
        onSignComplete={() => {
          // 重新加载补充协议
          if (currentChange) {
            fetchSupplementaryByChangeId(currentChange.id).then(data => {
              setSupplementary(data);
            });
          }
        }}
      />
    </div>
  );
}
