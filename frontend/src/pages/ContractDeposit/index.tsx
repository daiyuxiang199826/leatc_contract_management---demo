import { useState, useEffect } from 'react';
import { Tabs } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import DepositCollectionList from './DepositCollection';
import DepositRefundList from './DepositRefund';

export default function ContractDepositContainer() {
  const navigate = useNavigate();
  const location = useLocation();

  // 根据路径确定当前 Tab
  const getActiveKey = () => {
    if (location.pathname.includes('/contract/deposit/collection')) return 'collection';
    if (location.pathname.includes('/contract/deposit/refund')) return 'refund';
    return 'collection';
  };

  const [activeKey, setActiveKey] = useState(getActiveKey());

  // 监听路由变化，更新 Tab
  useEffect(() => {
    setActiveKey(getActiveKey());
  }, [location.pathname]);

  const handleTabChange = (key: string) => {
    setActiveKey(key);
    navigate(`/contract/deposit/${key}`);
  };

  const tabItems = [
    {
      key: 'collection',
      label: '履约保证金收取',
      children: <DepositCollectionList />,
    },
    {
      key: 'refund',
      label: '履约保证金退还',
      children: <DepositRefundList />,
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