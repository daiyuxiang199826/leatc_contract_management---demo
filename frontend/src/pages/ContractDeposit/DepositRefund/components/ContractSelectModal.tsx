import { useState, useEffect } from 'react';
import { Modal, Table, Input, Button, Space, App } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

// Mock 合同数据（有收取记录的合同）
const MOCK_CONTRACTS_WITH_COLLECTION = [
  {
    id: 'c1',
    contractNo: 'HT-2024-001',
    contractName: '智慧园区建设项目合同',
    projectId: 'p1',
    projectName: '智慧园区建设项目',
    partyB: '北京智慧科技有限公司',
    contractDepositAmount: 500000,
    collectedAmount: 500000,
    refundedAmount: 0,
    availableRefundAmount: 500000,
    signDate: '2024-01-10',
  },
  {
    id: 'c2',
    contractNo: 'HT-2024-002',
    contractName: '数据中心运维服务合同',
    projectId: 'p2',
    projectName: '数据中心运维项目',
    partyB: '上海数据服务有限公司',
    contractDepositAmount: 200000,
    collectedAmount: 100000,
    refundedAmount: 0,
    availableRefundAmount: 100000,
    signDate: '2024-01-15',
  },
  {
    id: 'c3',
    contractNo: 'HT-2024-003',
    contractName: '企业云平台开发合同',
    projectId: 'p3',
    projectName: '企业云平台项目',
    partyB: '深圳云计算科技有限公司',
    contractDepositAmount: 300000,
    collectedAmount: 300000,
    refundedAmount: 150000,
    availableRefundAmount: 150000,
    signDate: '2024-02-01',
  },
  {
    id: 'c5',
    contractNo: 'HT-2024-005',
    contractName: '办公自动化系统升级合同',
    projectId: 'p5',
    projectName: 'OA系统升级项目',
    partyB: '广州办公软件有限公司',
    contractDepositAmount: 80000,
    collectedAmount: 80000,
    refundedAmount: 0,
    availableRefundAmount: 80000,
    signDate: '2024-02-10',
  },
  {
    id: 'c7',
    contractNo: 'HT-2024-007',
    contractName: 'ERP系统定制开发合同',
    projectId: 'p7',
    projectName: 'ERP定制项目',
    partyB: '武汉企业管理软件有限公司',
    contractDepositAmount: 400000,
    collectedAmount: 400000,
    refundedAmount: 200000,
    availableRefundAmount: 200000,
    signDate: '2024-02-20',
  },
  {
    id: 'c9',
    contractNo: 'HT-2024-009',
    contractName: '移动应用开发合同',
    projectId: 'p9',
    projectName: '移动应用开发项目',
    partyB: '杭州移动互联网有限公司',
    contractDepositAmount: 120000,
    collectedAmount: 120000,
    refundedAmount: 120000,
    availableRefundAmount: 0,
    signDate: '2024-03-01',
  },
  {
    id: 'c11',
    contractNo: 'HT-2024-011',
    contractName: '物联网平台开发合同',
    projectId: 'p11',
    projectName: '物联网平台项目',
    partyB: '深圳物联网科技有限公司',
    contractDepositAmount: 350000,
    collectedAmount: 350000,
    refundedAmount: 175000,
    availableRefundAmount: 175000,
    signDate: '2024-03-10',
  },
  {
    id: 'c13',
    contractNo: 'HT-2024-013',
    contractName: '区块链应用开发合同',
    projectId: 'p13',
    projectName: '区块链应用项目',
    partyB: '广州区块链技术有限公司',
    contractDepositAmount: 280000,
    collectedAmount: 280000,
    refundedAmount: 280000,
    availableRefundAmount: 0,
    signDate: '2024-03-20',
  },
  {
    id: 'c17',
    contractNo: 'HT-2024-017',
    contractName: '医疗信息系统建设合同',
    projectId: 'p17',
    projectName: '医疗信息系统项目',
    partyB: '武汉医疗科技有限公司',
    contractDepositAmount: 380000,
    collectedAmount: 380000,
    refundedAmount: 380000,
    availableRefundAmount: 0,
    signDate: '2024-04-10',
  },
  {
    id: 'c19',
    contractNo: 'HT-2024-019',
    contractName: '智能制造系统建设合同',
    projectId: 'p19',
    projectName: '智能制造系统项目',
    partyB: '深圳智能制造科技有限公司',
    contractDepositAmount: 420000,
    collectedAmount: 420000,
    refundedAmount: 210000,
    availableRefundAmount: 210000,
    signDate: '2024-04-20',
  },
];

interface ContractSelectModalProps {
  open: boolean;
  onSelect: (contract: typeof MOCK_CONTRACTS_WITH_COLLECTION[0]) => void;
  onCancel: () => void;
}

export default function ContractSelectModal({
  open,
  onSelect,
  onCancel,
}: ContractSelectModalProps) {
  const [keyword, setKeyword] = useState('');
  const [filteredData, setFilteredData] = useState(MOCK_CONTRACTS_WITH_COLLECTION);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // 搜索过滤
  useEffect(() => {
    if (keyword) {
      const k = keyword.toLowerCase();
      setFilteredData(
        MOCK_CONTRACTS_WITH_COLLECTION.filter(
          (c) =>
            c.contractNo.toLowerCase().includes(k) ||
            c.contractName.toLowerCase().includes(k) ||
            c.partyB.toLowerCase().includes(k)
        )
      );
    } else {
      setFilteredData(MOCK_CONTRACTS_WITH_COLLECTION);
    }
  }, [keyword]);

  // 重置状态
  useEffect(() => {
    if (open) {
      setKeyword('');
      setFilteredData(MOCK_CONTRACTS_WITH_COLLECTION);
      setSelectedRowKeys([]);
    }
  }, [open]);

  // 金额格式化
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  // 列配置
  const columns = [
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
      title: '签约方（乙方）',
      dataIndex: 'partyB',
      key: 'partyB',
      width: 180,
      ellipsis: true,
    },
    {
      title: '已收取（元）',
      dataIndex: 'collectedAmount',
      key: 'collectedAmount',
      width: 120,
      align: 'right',
      render: (value: number) => formatAmount(value),
    },
    {
      title: '已退还（元）',
      dataIndex: 'refundedAmount',
      key: 'refundedAmount',
      width: 120,
      align: 'right',
      render: (value: number) => formatAmount(value),
    },
    {
      title: '可退金额（元）',
      dataIndex: 'availableRefundAmount',
      key: 'availableRefundAmount',
      width: 140,
      align: 'right',
      render: (value: number) => (
        <span style={{ color: value > 0 ? '#52c41a' : '#999' }}>
          {formatAmount(value)}
        </span>
      ),
    },
  ];

  // 确认选择
  const handleOk = () => {
    if (selectedRowKeys.length === 0) {
      return;
    }
    const selectedContract = MOCK_CONTRACTS_WITH_COLLECTION.find((c) => c.id === selectedRowKeys[0]);
    if (selectedContract) {
      onSelect(selectedContract);
    }
  };

  return (
    <Modal
      title="选择关联合同"
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      width={900}
      destroyOnHidden
      okText="确定"
      cancelText="取消"
      okButtonProps={{ disabled: selectedRowKeys.length === 0 }}
    >
      <div style={{ marginBottom: 16 }}>
        <Input
          prefix={<SearchOutlined />}
          placeholder="搜索合同编号/名称/签约方"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          allowClear
          style={{ width: 300 }}
        />
      </div>
      <Table
        size="small"
        rowKey="id"
        columns={columns}
        dataSource={filteredData}
        pagination={{ pageSize: 10, showTotal: (t) => `共 ${t} 条` }}
        rowSelection={{
          type: 'radio',
          selectedRowKeys,
          onChange: setSelectedRowKeys,
          getCheckboxProps: (record) => ({
            disabled: record.availableRefundAmount === 0,
          }),
        }}
        scroll={{ y: 400 }}
      />
    </Modal>
  );
}