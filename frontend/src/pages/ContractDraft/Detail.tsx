import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Descriptions, Tag, Tabs, Table, Button, Space, Timeline, Typography } from 'antd';
import { EditOutlined, FileTextOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useContractStore } from '../../stores/contractStore';
import { descriptionsStyle } from '../../styles/listPage';
import { CONTRACT_STATUS_MAP, PAYMENT_TYPE_MAP, PRICE_TYPE_MAP, PARTY_ROLE_MAP } from './shared/constants';
import styles from './Detail.styles.module.css';

const { Title, Text, Paragraph } = Typography;

export default function ContractDraftDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentContract, listLoading, fetchContractById } = useContractStore();
  const [activeTab, setActiveTab] = useState('info');

  useEffect(() => {
    if (id) fetchContractById(id);
  }, [id, fetchContractById]);

  if (!currentContract) {
    return <div style={{ padding: 24, textAlign: 'center' }}>{listLoading ? '加载中...' : '合同不存在'}</div>;
  }

  const contract = currentContract;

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

  const tabItems = [
    {
      key: 'info',
      label: '合同信息',
      children: (
        <div>
          <Card title="基本信息" style={{ marginBottom: 16 }}>
            <Descriptions column={3} bordered size="small" style={descriptionsStyle}>
              <Descriptions.Item label="合同编号">{contract.contractNo}</Descriptions.Item>
              <Descriptions.Item label="合同名称">{contract.contractName}</Descriptions.Item>
              <Descriptions.Item label="合同类型">{contract.contractType}</Descriptions.Item>
              <Descriptions.Item label="收付款类型"><Tag color={PAYMENT_TYPE_MAP[contract.paymentType].color}>{PAYMENT_TYPE_MAP[contract.paymentType].label}</Tag></Descriptions.Item>
              <Descriptions.Item label="价格类型"><Tag color={PRICE_TYPE_MAP[contract.priceType].color}>{PRICE_TYPE_MAP[contract.priceType].label}</Tag></Descriptions.Item>
              <Descriptions.Item label="单据状态"><Tag color={CONTRACT_STATUS_MAP[contract.status].color}>{CONTRACT_STATUS_MAP[contract.status].label}</Tag></Descriptions.Item>
              <Descriptions.Item label="是否框架合同">{contract.isFramework ? '是' : '否'}</Descriptions.Item>
              <Descriptions.Item label="是否补充合同">{contract.isSupplementary ? '是' : '否'}</Descriptions.Item>
              <Descriptions.Item label="所属项目">{contract.projectName || '-'}</Descriptions.Item>
              <Descriptions.Item label="经办人">{contract.handler}</Descriptions.Item>
              <Descriptions.Item label="所属部门">{contract.department}</Descriptions.Item>
              <Descriptions.Item label="创建时间">{contract.createdAt}</Descriptions.Item>
            </Descriptions>
          </Card>

          <Card title="合同日期" style={{ marginBottom: 16 }}>
            <Descriptions column={4} bordered size="small" style={descriptionsStyle}>
              <Descriptions.Item label="合同签订日期">{contract.signDate || '-'}</Descriptions.Item>
              <Descriptions.Item label="合同生效日期">{contract.effectDate || '-'}</Descriptions.Item>
              <Descriptions.Item label="合同开始日期">{contract.startDate || '-'}</Descriptions.Item>
              <Descriptions.Item label="合同结束日期">{contract.endDate || '-'}</Descriptions.Item>
            </Descriptions>
          </Card>

          <Card title="签约方信息" style={{ marginBottom: 16 }}>
            <Table
              dataSource={contract.parties}
              rowKey="id"
              pagination={false}
              size="small"
              columns={[
                { title: '角色', dataIndex: 'role', key: 'role', render: (v: keyof typeof PARTY_ROLE_MAP) => PARTY_ROLE_MAP[v] },
                { title: '签约单位', dataIndex: 'unitName', key: 'unitName' },
                { title: '联系人', dataIndex: 'contactPerson', key: 'contactPerson', render: (v: string) => v || '-' },
                { title: '联系电话', dataIndex: 'contactPhone', key: 'contactPhone', render: (v: string) => v || '-' },
                { title: '签约代表人', dataIndex: 'representative', key: 'representative', render: (v: string) => v || '-' },
                { title: '签署地点', dataIndex: 'signLocation', key: 'signLocation', render: (v: string) => v || '-' },
              ]}
            />
          </Card>

          <Card title="合同金额" style={{ marginBottom: 16 }}>
            <div style={{ padding: 16 }}>{getAmountDisplay()}</div>
          </Card>

          <Card title="履约保证金" style={{ marginBottom: 16 }}>
            <Descriptions column={4} bordered size="small" style={descriptionsStyle}>
              <Descriptions.Item label="是否需要">{contract.deposit.required ? '是' : '否'}</Descriptions.Item>
              {contract.deposit.required && (
                <>
                  <Descriptions.Item label="保证金金额">{contract.deposit.amount ? `¥${contract.deposit.amount.toLocaleString()}` : '-'}</Descriptions.Item>
                  <Descriptions.Item label="缴纳方式">{contract.deposit.paymentMethod || '-'}</Descriptions.Item>
                  <Descriptions.Item label="缴纳截止日期">{contract.deposit.deadline || '-'}</Descriptions.Item>
                </>
              )}
            </Descriptions>
          </Card>

          <Card title="合同正文" style={{ marginBottom: 16 }}>
            <div className={styles.contentArea}>
              {contract.contentText ? (
                <Paragraph style={{ whiteSpace: 'pre-wrap' }}>{contract.contentText}</Paragraph>
              ) : contract.contentFileName ? (
                <div>已上传文件：{contract.contentFileName}</div>
              ) : (
                <Text type="secondary">暂无正文内容</Text>
              )}
            </div>
          </Card>

          {contract.remark && (
            <Card title="备注" style={{ marginBottom: 16 }}>
              <div className={styles.remarkArea}>{contract.remark}</div>
            </Card>
          )}
        </div>
      ),
    },
    {
      key: 'change',
      label: '合同变更记录',
      children: <div className={styles.emptyContent}>暂无变更记录</div>,
    },
    {
      key: 'payment',
      label: contract.paymentType === 'receipt' ? '收款计划' : '付款计划',
      children: <div className={styles.emptyContent}>暂无{contract.paymentType === 'receipt' ? '收款' : '付款'}计划</div>,
    },
    {
      key: 'records',
      label: '收付款记录',
      children: <div className={styles.emptyContent}>暂无收付款记录</div>,
    },
    {
      key: 'log',
      label: '操作日志',
      children: (
        <Timeline items={[{ content: `${contract.createdAt} - ${contract.createdBy} 创建合同` }]} style={{ padding: 24 }} />
      ),
    },
  ];

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/draft')}>返回列表</Button>
          <Title level={4} style={{ margin: 0 }}>{contract.contractName}</Title>
          <Tag color={CONTRACT_STATUS_MAP[contract.status].color}>{CONTRACT_STATUS_MAP[contract.status].label}</Tag>
        </Space>
        <Space>
          {(contract.status === 'draft' || contract.status === 'rejected') && (
            <>
              <Button icon={<EditOutlined />} onClick={() => navigate(`/contract/draft/edit?id=${contract.id}`)}>编辑</Button>
              <Button icon={<FileTextOutlined />} onClick={() => navigate(`/contract/draft/content/${contract.id}`)}>修改正文</Button>
            </>
          )}
        </Space>
      </div>
      <Tabs items={tabItems} activeKey={activeTab} onChange={setActiveTab} />
    </div>
  );
}
