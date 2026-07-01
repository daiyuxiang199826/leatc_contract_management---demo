import { useState } from 'react';
import { Tabs } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import PaymentPlanList from './PaymentPlan';
import ContractPaymentList from './ContractPayment';
import ContractSettlementList from './ContractSettlement';

export default function ContractPaymentContainer() {
  const navigate = useNavigate();
  const location = useLocation();

  // 根据路径确定当前 Tab
  const getActiveKey = () => {
    if (location.pathname.includes('/contract/payment/plan')) return 'plan';
    if (location.pathname.includes('/contract/payment/payment')) return 'payment';
    if (location.pathname.includes('/contract/payment/settlement')) return 'settlement';
    return 'plan';
  };

  const [activeKey, setActiveKey] = useState(getActiveKey());

  const handleTabChange = (key: string) => {
    setActiveKey(key);
    navigate(`/contract/payment/${key}`);
  };

  const tabItems = [
    {
      key: 'plan',
      label: '付款计划',
      children: <PaymentPlanList />,
    },
    {
      key: 'payment',
      label: '合同付款',
      children: <ContractPaymentList />,
    },
    {
      key: 'settlement',
      label: '合同结算',
      children: <ContractSettlementList />,
    },
  ];

  return (
    <div style={{ padding: 16, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Tabs
        activeKey={activeKey}
        items={tabItems}
        onChange={handleTabChange}
        style={{ flex: 1, overflow: 'hidden' }}
      />
    </div>
  );
}
