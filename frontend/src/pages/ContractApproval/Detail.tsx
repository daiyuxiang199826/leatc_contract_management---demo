/**
 * 合同审批 - 详情页
 * 功能：查看合同详情、审批流程、补充协议、收付款计划
 * 规范：使用 pageHeaderStyle + pageContentStyle + Tabs 布局，集成流程组件
 */
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Tag, Tabs, Table, Button, Space, Popconfirm, App, Spin, Typography, Modal } from 'antd';
import { EditOutlined, FileTextOutlined, ArrowLeftOutlined, CheckCircleOutlined, RollbackOutlined, EyeOutlined, FullscreenOutlined } from '@ant-design/icons';
import { useContractStore } from '@/stores/contractStore';
import { useSupplementaryContractStore } from '@/stores/supplementaryContractStore';
import { listContainerStyle, pageHeaderStyle, pageContentStyle, detailGridStyle } from '@/styles/listPage';
import '@/styles/listPage.css';
import { CONTRACT_STATUS_MAP, PAYMENT_TYPE_COLOR, PAYMENT_TYPE_LABEL, PRICE_TYPE_COLOR, PRICE_TYPE_LABEL, PARTY_ROLE_LABEL, SUPPLEMENTARY_STATUS_MAP } from './shared/constants';
import SupplementaryContractModal from './components/SupplementaryContractModal';
import { ProcessDiagram, FlowComments, OperationLog } from '@/components/process';
import { fetchProcessData } from '@/mock';
import type { SupplementaryContract, ProcessNode, ProcessRecord, FlowComment } from '@/types';

const { Text } = Typography;

export default function ContractApprovalDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { message, modal } = App.useApp();
  const { currentContract, listLoading, mutationLoading, fetchContractById, withdrawContract, submitContract, approveContract } = useContractStore();
  const { fetchSupplementaryByMainContract } = useSupplementaryContractStore();

  const [supplementaryContracts, setSupplementaryContracts] = useState<SupplementaryContract[]>([]);
  const [supplementaryLoading, setSupplementaryLoading] = useState(false);
  const [supplementaryModalOpen, setSupplementaryModalOpen] = useState(false);
  const [selectedSupplementary, setSelectedSupplementary] = useState<SupplementaryContract | null>(null);

  // 流程数据状态
  const [processNodes, setProcessNodes] = useState<ProcessNode[]>([]);
  const [processRecords, setProcessRecords] = useState<ProcessRecord[]>([]);
  const [flowComments, setFlowComments] = useState<FlowComment[]>([]);
  const [processLoading, setProcessLoading] = useState(false);

  // 正文预览弹窗状态
  const [contentPreviewOpen, setContentPreviewOpen] = useState(false);

  useEffect(() => {
    if (id) fetchContractById(id);
  }, [id, fetchContractById]);

  // 加载补充协议列表
  useEffect(() => {
    if (id && currentContract) {
      setSupplementaryLoading(true);
      fetchSupplementaryByMainContract(id).then(list => {
        setSupplementaryContracts(list);
        setSupplementaryLoading(false);
      });
    }
  }, [id, currentContract, fetchSupplementaryByMainContract]);

  // 加载流程数据
  useEffect(() => {
    if (currentContract) {
      setProcessLoading(true);
      // 将合同状态映射到流程状态
      const workflowStatus = currentContract.status === 'pending_approval' ? 'draft' :
                             currentContract.status === 'pending' ? 'pending' :
                             currentContract.status === 'completed' ? 'approved' :
                             currentContract.status === 'rejected' ? 'rejected' :
                             currentContract.status === 'draft' ? 'draft' : 'draft';
      fetchProcessData(workflowStatus).then((data) => {
        setProcessNodes(data.nodes);
        setProcessRecords(data.records);
        setFlowComments(data.comments);
        setProcessLoading(false);
      });
    }
  }, [currentContract]);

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

  // 查看补充协议详情
  const handleViewSupplementary = (record: SupplementaryContract) => {
    setSelectedSupplementary(record);
    setSupplementaryModalOpen(true);
  };

  // 撤回合同
  const handleWithdraw = async () => {
    if (!id) return;
    const result = await withdrawContract(id);
    if (result) {
      message.success('撤回成功');
    }
  };

  // 重新提交
  const handleSubmit = async () => {
    if (!id) return;
    const result = await submitContract(id);
    if (result) {
      message.success('提交成功');
    }
  };

  // 审批通过
  const handleApprove = () => {
    modal.confirm({
      title: '确认审批通过',
      content: '确定要审批通过该合同吗？',
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        try {
          await approveContract(id!);
          message.success('审批通过成功');
        } catch {
          // 错误已在 store 中处理
        }
      },
    });
  };

  if (listLoading || processLoading) {
    return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  }
  if (!currentContract) {
    return <div style={{ padding: 24, textAlign: 'center' }}>合同不存在</div>;
  }

  const contract = currentContract;

  // 获取金额显示
  const getAmountDisplay = () => {
    const { amount } = contract;
    if (amount.priceType === 'total' && amount.signAmount) {
      return (
        <>
          <div>合同签订金额：¥{amount.signAmount.toLocaleString()}</div>
          {amount.taxRate !== undefined && <div>税率：{amount.taxRate}%</div>}
          {amount.taxAmount !== undefined && <div>税额：¥{amount.taxAmount.toLocaleString()}</div>}
          {amount.excludeTaxAmount !== undefined && <div>不含税金额：¥{amount.excludeTaxAmount.toLocaleString()}</div>}
        </>
      );
    }
    if (amount.priceType === 'unit' && amount.unitPrice) {
      return (
        <>
          <div>单价：¥{amount.unitPrice}/{amount.measureUnit || '单位'}</div>
          {amount.estimatedQuantity !== undefined && <div>预估数量：{amount.estimatedQuantity}</div>}
          {amount.estimatedTotalAmount !== undefined && <div>预估总金额：¥{amount.estimatedTotalAmount.toLocaleString()}</div>}
          {amount.maxLimit !== undefined && <div>最高限额：¥{amount.maxLimit.toLocaleString()}</div>}
        </>
      );
    }
    if (amount.priceType === 'rate' && amount.feeRate) {
      return (
        <>
          <div>费率：{amount.feeRate}%</div>
          <div>计算基数说明：{amount.feeBaseDescription}</div>
          {amount.estimatedBaseAmount !== undefined && <div>预估基数金额：¥{amount.estimatedBaseAmount.toLocaleString()}</div>}
          {amount.estimatedFeeAmount !== undefined && <div>预估费用金额：¥{amount.estimatedFeeAmount.toLocaleString()}</div>}
        </>
      );
    }
    return '-';
  };

  // 权限判断
  const canEdit = contract.status === 'draft' || contract.status === 'rejected' || contract.status === 'pending_approval';
  const canWithdraw = contract.status === 'pending';
  const canSubmit = contract.status === 'rejected';
  const canApprove = contract.status === 'pending';

  // 合同信息内容（用于流程表单 Tab）
  const contractInfoContent = (
    <div>
      <Card
        title={<span className="section-title">基本信息</span>}
        size="small"
        style={{ marginBottom: 12 }}
        styles={{ body: { padding: 0 } }}
      >
        <div className="detail-grid" style={detailGridStyle}>
          <div className="label">合同编号</div>
          <div className="value">{contract.contractNo}</div>
          <div className="label">合同名称</div>
          <div className="value">{contract.contractName}</div>
          <div className="label">合同类型</div>
          <div className="value">{contract.contractType}</div>

          <div className="label">收付款类型</div>
          <div className="value"><Tag color={PAYMENT_TYPE_COLOR[contract.paymentType]}>{PAYMENT_TYPE_LABEL[contract.paymentType]}</Tag></div>
          <div className="label">价格类型</div>
          <div className="value"><Tag color={PRICE_TYPE_COLOR[contract.priceType]}>{PRICE_TYPE_LABEL[contract.priceType]}</Tag></div>
          <div className="label">单据状态</div>
          <div className="value"><Tag color={CONTRACT_STATUS_MAP[contract.status].color}>{CONTRACT_STATUS_MAP[contract.status].label}</Tag></div>

          <div className="label">是否框架合同</div>
          <div className="value">{contract.isFramework ? '是' : '否'}</div>
          <div className="label">是否补充合同</div>
          <div className="value">{contract.isSupplementary ? '是' : '否'}</div>
          <div className="label">所属项目</div>
          <div className="value">{contract.projectName || '-'}</div>

          <div className="label">经办人</div>
          <div className="value">{contract.handler}</div>
          <div className="label">所属部门</div>
          <div className="value">{contract.department}</div>
          <div className="label">创建时间</div>
          <div className="value">{contract.createdAt}</div>
        </div>
      </Card>

      <Card
        title={<span className="section-title">合同日期</span>}
        size="small"
        style={{ marginBottom: 12 }}
        styles={{ body: { padding: 0 } }}
      >
        <div className="detail-grid" style={{ ...detailGridStyle, gridTemplateColumns: '120px 1fr 120px 1fr' }}>
          <div className="label">合同签订日期</div>
          <div className="value">{contract.signDate || '-'}</div>
          <div className="label">合同生效日期</div>
          <div className="value">{contract.effectDate || '-'}</div>
          <div className="label">合同开始日期</div>
          <div className="value">{contract.startDate || '-'}</div>
          <div className="label">合同结束日期</div>
          <div className="value">{contract.endDate || '-'}</div>
        </div>
      </Card>

      <Card title={<span className="section-title">签约方信息</span>} size="small" style={{ marginBottom: 12 }}>
        <Table
          className="detail-table"
          dataSource={contract.parties}
          rowKey="id"
          pagination={false}
          size="small"
          columns={[
            { title: '角色', dataIndex: 'role', key: 'role', render: (v: keyof typeof PARTY_ROLE_LABEL) => PARTY_ROLE_LABEL[v] },
            { title: '签约单位', dataIndex: 'unitName', key: 'unitName' },
            { title: '联系人', dataIndex: 'contactPerson', key: 'contactPerson', render: (v: string) => v || '-' },
            { title: '联系电话', dataIndex: 'contactPhone', key: 'contactPhone', render: (v: string) => v || '-' },
            { title: '签约代表人', dataIndex: 'representative', key: 'representative', render: (v: string) => v || '-' },
            { title: '签署地点', dataIndex: 'signLocation', key: 'signLocation', render: (v: string) => v || '-' },
          ]}
        />
      </Card>

      <Card title={<span className="section-title">合同金额</span>} size="small" style={{ marginBottom: 12 }}>
        <div style={{ padding: 16 }}>{getAmountDisplay()}</div>
      </Card>

      <Card
        title={<span className="section-title">履约保证金</span>}
        size="small"
        style={{ marginBottom: 12 }}
        styles={{ body: { padding: 0 } }}
      >
        <div className="detail-grid" style={{ ...detailGridStyle, gridTemplateColumns: '120px 1fr 120px 1fr 120px 1fr' }}>
          <div className="label">是否需要</div>
          <div className="value">{contract.deposit.required ? '是' : '否'}</div>
          {contract.deposit.required && (
            <>
              <div className="label">保证金金额</div>
              <div className="value">{contract.deposit.amount ? `¥${contract.deposit.amount.toLocaleString()}` : '-'}</div>
              <div className="label">缴纳方式</div>
              <div className="value">{contract.deposit.paymentMethod || '-'}</div>
              <div className="label">缴纳截止日期</div>
              <div className="value">{contract.deposit.deadline || '-'}</div>
            </>
          )}
        </div>
      </Card>

      <Card 
        title={<span className="section-title">合同正文</span>} 
        size="small" 
        style={{ marginBottom: 12 }}
        extra={contract.contentText ? (
          <Button type="link" size="small" icon={<FullscreenOutlined />} onClick={() => setContentPreviewOpen(true)}>
            展开预览
          </Button>
        ) : null}
      >
        <div style={{ padding: 16, background: '#f5f5f5', borderRadius: 4, maxHeight: 400, overflow: 'auto' }}>
          {contract.contentText ? (
            <div dangerouslySetInnerHTML={{ __html: contract.contentText }} />
          ) : contract.contentFileName ? (
            <div>已上传文件：{contract.contentFileName}</div>
          ) : (
            <Text type="secondary">暂无正文内容</Text>
          )}
        </div>
      </Card>

      {/* 附件 */}
      {contract.attachments && contract.attachments.length > 0 && (
        <Card title={<span className="section-title">附件</span>} size="small" style={{ marginBottom: 12 }}>
          <div style={{ padding: 16 }}>
            {contract.attachments.map((file, index) => (
              <div key={index} style={{ marginBottom: index < contract.attachments.length - 1 ? 8 : 0 }}>
                <Text>{file}</Text>
              </div>
            ))}
          </div>
        </Card>
      )}

      {contract.remark && (
        <Card title={<span className="section-title">备注</span>} size="small" style={{ marginBottom: 12 }}>
          <div style={{ padding: 16 }}>{contract.remark}</div>
        </Card>
      )}

      {/* 流转意见 */}
      <Card title={<span className="section-title">流转意见</span>} size="small" style={{ marginBottom: 12 }}>
        <FlowComments comments={flowComments} />
      </Card>
    </div>
  );

  // 补充协议模拟数据
  const mockSupplementaryContracts: SupplementaryContract[] = [
    {
      id: 's1',
      contractNo: 'BCHT202606001',
      contractName: '办公设备采购合同补充协议（一）',
      mainContractId: contract.id,
      beforeAmount: 500000,
      changeAmount: 100000,
      afterAmount: 600000,
      signDate: '2026-07-15',
      status: 'signed',
      changeReason: '增加采购数量',
      createdBy: '张三',
      createdAt: '2026-07-10 10:00:00',
    },
    {
      id: 's2',
      contractNo: 'BCHT202606002',
      contractName: '办公设备采购合同补充协议（二）',
      mainContractId: contract.id,
      beforeAmount: 600000,
      changeAmount: -50000,
      afterAmount: 550000,
      signDate: '2026-08-20',
      status: 'signed',
      changeReason: '部分设备取消采购',
      createdBy: '张三',
      createdAt: '2026-08-15 14:00:00',
    },
    {
      id: 's3',
      contractNo: 'BCHT202609001',
      contractName: '办公设备采购合同补充协议（三）',
      mainContractId: contract.id,
      beforeAmount: 550000,
      changeAmount: 80000,
      afterAmount: 630000,
      signDate: '',
      status: 'pending_sign',
      changeReason: '追加售后服务费用',
      createdBy: '李四',
      createdAt: '2026-09-01 09:00:00',
    },
  ];

  // 付款计划模拟数据
  const mockPaymentPlans = [
    { id: 'p1', period: 1, milestone: '合同签订', planAmount: 200000, planDate: '2026-06-20', paidAmount: 200000, paymentStatus: 'completed' },
    { id: 'p2', period: 2, milestone: '设备交付', planAmount: 250000, planDate: '2026-08-15', paidAmount: 150000, paymentStatus: 'partial' },
    { id: 'p3', period: 3, milestone: '验收合格', planAmount: 130000, planDate: '2026-10-01', paidAmount: 0, paymentStatus: 'pending' },
    { id: 'p4', period: 4, milestone: '质保期满', planAmount: 50000, planDate: '2027-04-01', paidAmount: 0, paymentStatus: 'pending' },
  ];

  // 收付款记录模拟数据
  const mockPaymentRecords = [
    { id: 'r1', date: '2026-06-20', type: '付款', amount: 200000, method: '银行转账', bankAccount: '招商银行 6225****1234', remark: '首期付款', operator: '张三' },
    { id: 'r2', date: '2026-08-10', type: '付款', amount: 100000, method: '银行转账', bankAccount: '招商银行 6225****1234', remark: '部分二期付款', operator: '张三' },
    { id: 'r3', date: '2026-08-15', type: '付款', amount: 50000, method: '银行转账', bankAccount: '招商银行 6225****1234', remark: '二期付款尾款', operator: '李四' },
  ];

  // 使用模拟数据（如果 API 数据为空）
  const displaySupplementaryContracts = supplementaryContracts.length > 0 ? supplementaryContracts : mockSupplementaryContracts;

  // 补充协议表格
  const supplementaryTable = (
    <Table
      dataSource={displaySupplementaryContracts}
      rowKey="id"
      loading={supplementaryLoading}
      pagination={false}
      size="small"
      columns={[
        {
          title: '协议编号',
          dataIndex: 'contractNo',
          key: 'contractNo',
          width: 140,
          render: (text: string, record: SupplementaryContract) => (
            <Button type="link" onClick={() => handleViewSupplementary(record)} style={{ padding: 0 }}>
              {text}
            </Button>
          ),
        },
        { title: '协议名称', dataIndex: 'contractName', key: 'contractName', width: 200, ellipsis: true },
        { title: '变更前金额（元）', dataIndex: 'beforeAmount', key: 'beforeAmount', width: 120, render: (v: number) => formatAmount(v) },
        { title: '变更金额（元）', dataIndex: 'changeAmount', key: 'changeAmount', width: 120, render: renderChangeAmount },
        { title: '变更后金额（元）', dataIndex: 'afterAmount', key: 'afterAmount', width: 120, render: (v: number) => formatAmount(v) },
        { title: '签订日期', dataIndex: 'signDate', key: 'signDate', width: 120, render: (v: string) => v || '-' },
        {
          title: '状态',
          dataIndex: 'status',
          key: 'status',
          width: 90,
          render: (v: 'pending_sign' | 'signed') => (
            <Tag color={SUPPLEMENTARY_STATUS_MAP[v]?.color}>{SUPPLEMENTARY_STATUS_MAP[v]?.label}</Tag>
          ),
        },
        {
          title: '操作',
          key: 'action',
          width: 100,
          render: (_: unknown, record: SupplementaryContract) => (
            <Button type="link" icon={<EyeOutlined />} onClick={() => handleViewSupplementary(record)}>查看</Button>
          ),
        },
      ]}
      locale={{ emptyText: '暂无补充协议' }}
    />
  );

  // 付款计划表格
  const paymentPlanTable = (
    <Table
      dataSource={mockPaymentPlans}
      rowKey="id"
      pagination={false}
      size="small"
      columns={[
        { title: '期次', dataIndex: 'period', key: 'period', width: 60 },
        { title: '里程碑', dataIndex: 'milestone', key: 'milestone', width: 120 },
        { title: '计划金额（元）', dataIndex: 'planAmount', key: 'planAmount', width: 120, align: 'right', render: (v: number) => formatAmount(v) },
        { title: '计划日期', dataIndex: 'planDate', key: 'planDate', width: 100 },
        { title: '已付金额（元）', dataIndex: 'paidAmount', key: 'paidAmount', width: 120, align: 'right', render: (v: number) => formatAmount(v) },
        {
          title: '付款状态',
          dataIndex: 'paymentStatus',
          key: 'paymentStatus',
          width: 90,
          render: (v: string) => {
            const colorMap: Record<string, string> = { completed: 'success', partial: 'processing', pending: 'default' };
            const labelMap: Record<string, string> = { completed: '已完成', partial: '部分支付', pending: '待支付' };
            return <Tag color={colorMap[v]}>{labelMap[v]}</Tag>;
          },
        },
      ]}
      summary={() => (
        <Table.Summary.Row>
          <Table.Summary.Cell index={0} colSpan={2}>合计</Table.Summary.Cell>
          <Table.Summary.Cell index={2} align="right">
            <Text strong>{formatAmount(mockPaymentPlans.reduce((sum, p) => sum + p.planAmount, 0))}</Text>
          </Table.Summary.Cell>
          <Table.Summary.Cell index={3} />
          <Table.Summary.Cell index={4} align="right">
            <Text strong>{formatAmount(mockPaymentPlans.reduce((sum, p) => sum + p.paidAmount, 0))}</Text>
          </Table.Summary.Cell>
          <Table.Summary.Cell index={5} />
        </Table.Summary.Row>
      )}
    />
  );

  // 收付款记录表格
  const paymentRecordTable = (
    <Table
      dataSource={mockPaymentRecords}
      rowKey="id"
      pagination={false}
      size="small"
      columns={[
        { title: '日期', dataIndex: 'date', key: 'date', width: 100 },
        { title: '类型', dataIndex: 'type', key: 'type', width: 80, render: (v: string) => <Tag color={v === '付款' ? 'blue' : 'green'}>{v}</Tag> },
        { title: '金额（元）', dataIndex: 'amount', key: 'amount', width: 120, align: 'right', render: (v: number) => formatAmount(v) },
        { title: '方式', dataIndex: 'method', key: 'method', width: 100 },
        { title: '银行账户', dataIndex: 'bankAccount', key: 'bankAccount', width: 180 },
        { title: '备注', dataIndex: 'remark', key: 'remark', width: 150, ellipsis: true },
        { title: '操作人', dataIndex: 'operator', key: 'operator', width: 80 },
      ]}
      summary={() => (
        <Table.Summary.Row>
          <Table.Summary.Cell index={0} colSpan={2}>合计</Table.Summary.Cell>
          <Table.Summary.Cell index={2} align="right">
            <Text strong>{formatAmount(mockPaymentRecords.reduce((sum, r) => sum + r.amount, 0))}</Text>
          </Table.Summary.Cell>
          <Table.Summary.Cell index={3} colSpan={4} />
        </Table.Summary.Row>
      )}
    />
  );

  // Tab 配置
  const tabItems = [
    { key: 'form', label: '流程表单', children: contractInfoContent },
    { key: 'diagram', label: '流程图', children: <ProcessDiagram nodes={processNodes} /> },
    { key: 'log', label: '操作记录', children: <OperationLog records={processRecords} /> },
    { key: 'supplementary', label: '补充协议', children: supplementaryTable },
    { key: 'payment', label: contract.paymentType === 'receipt' ? '收款计划' : '付款计划', children: paymentPlanTable },
    { key: 'records', label: '收付款记录', children: paymentRecordTable },
  ];

  return (
    <div style={listContainerStyle}>
      {/* 页头 */}
      <div style={pageHeaderStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/approval')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>{contract.contractName}</span>
          <Tag color={CONTRACT_STATUS_MAP[contract.status].color}>{CONTRACT_STATUS_MAP[contract.status].label}</Tag>
        </div>
        <Space>
          {canEdit && (
            <>
              <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/contract/approval/edit/${contract.id}`)}>编辑</Button>
              <Button icon={<FileTextOutlined />} onClick={() => navigate(`/contract/draft/content/${contract.id}?from=approval`)}>修改正文</Button>
            </>
          )}
          {canWithdraw && (
            <Popconfirm title="确认撤回" description="撤回后变为草稿" okText="确定" cancelText="取消" onConfirm={handleWithdraw}>
              <Button icon={<RollbackOutlined />} loading={mutationLoading}>撤回</Button>
            </Popconfirm>
          )}
          {canSubmit && (
            <Button type="primary" icon={<CheckCircleOutlined />} onClick={handleSubmit} loading={mutationLoading}>重新提交</Button>
          )}
          {canApprove && (
            <Button type="primary" icon={<CheckCircleOutlined />} onClick={handleApprove} loading={mutationLoading}>审批通过</Button>
          )}
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <Tabs items={tabItems} />
      </div>

      {/* 补充协议详情弹窗 */}
      <SupplementaryContractModal
        open={supplementaryModalOpen}
        supplementary={selectedSupplementary || undefined}
        onCancel={() => {
          setSupplementaryModalOpen(false);
          setSelectedSupplementary(null);
        }}
        onSignComplete={() => {
          if (id) {
            fetchSupplementaryByMainContract(id).then(list => {
              setSupplementaryContracts(list);
            });
          }
        }}
      />

      {/* 正文预览弹窗 */}
      <Modal
        title="合同正文预览"
        open={contentPreviewOpen}
        onCancel={() => setContentPreviewOpen(false)}
        footer={<Button onClick={() => setContentPreviewOpen(false)}>关闭</Button>}
        width={900}
        styles={{ body: { maxHeight: '70vh', overflow: 'auto', padding: 24 } }}
      >
        {contract.contentText && (
          <div dangerouslySetInnerHTML={{ __html: contract.contentText }} />
        )}
      </Modal>
    </div>
  );
}