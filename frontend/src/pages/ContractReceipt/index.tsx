import { useState } from 'react';
import { Tabs } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { DollarOutlined, FileTextOutlined, PayCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';
import ReceiptPlan from './ReceiptPlan';
import ContractInvoice from './ContractInvoice';
import ContractReceiptRecord from './ContractReceiptRecord';
import ContractReceiptSettlement from './ContractReceiptSettlement';

export default function ContractReceipt() {
  const navigate = useNavigate();
  const location = useLocation();

  // 根据当前路径确定活动 Tab
  const getActiveKey = () => {
    if (location.pathname.includes('/receipt/plan')) return 'plan';
    if (location.pathname.includes('/receipt/invoice')) return 'invoice';
    if (location.pathname.includes('/receipt/collection')) return 'collection';
    if (location.pathname.includes('/receipt/settlement')) return 'settlement';
    return 'plan';
  };

  const [activeKey, setActiveKey] = useState(getActiveKey());

  // Tab 切换时更新路由
  const handleTabChange = (key: string) => {
    setActiveKey(key);
    const routes: Record<string, string> = {
      plan: '/contract/receipt/plan',
      invoice: '/contract/receipt/invoice',
      collection: '/contract/receipt/collection',
      settlement: '/contract/receipt/settlement',
    };
    navigate(routes[key]);
  };

  // Tab 项配置
  const items = [
    {
      key: 'plan',
      label: (
        <span>
          <FileTextOutlined />
          收款计划
        </span>
      ),
      children: <ReceiptPlan />,
    },
    {
      key: 'invoice',
      label: (
        <span>
          <DollarOutlined />
          合同开票
        </span>
      ),
      children: <ContractInvoice />,
    },
    {
      key: 'collection',
      label: (
        <span>
          <PayCircleOutlined />
          合同收款
        </span>
      ),
      children: <ContractReceiptRecord />,
    },
    {
      key: 'settlement',
      label: (
        <span>
          <CheckCircleOutlined />
          合同结算
        </span>
      ),
      children: <ContractReceiptSettlement />,
    },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Tabs
        activeKey={activeKey}
        items={items}
        onChange={handleTabChange}
        style={{ paddingLeft: 16, marginBottom: 0 }}
        size="large"
      />
    </div>
  );
}
