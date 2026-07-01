import React, { useState, useEffect, useCallback } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout as AntLayout, Menu, Avatar, Dropdown, Button, Input, Badge, Popover, Breadcrumb, ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');
import {
  DashboardOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  UserOutlined,
  BellOutlined,
  FullscreenOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  FileTextOutlined,
  EditOutlined,
  SwapOutlined,
  DollarOutlined,
  PayCircleOutlined,
  SafetyCertificateOutlined,
  AlertOutlined,
  BarChartOutlined,
  SettingOutlined,
  SolutionOutlined,
  FileAddOutlined,
  UsergroupAddOutlined,
  TrophyOutlined,
  SafetyOutlined,
  RollbackOutlined,
  CopyOutlined,
  AuditOutlined,
  TeamOutlined,
  ProjectOutlined,
  BookOutlined,
  DatabaseOutlined,
  CalendarOutlined,
  FileSearchOutlined,
} from '@ant-design/icons';
import { useAuthStore } from '../../stores/authStore';
import { useDashboardStore } from '../../stores/dashboardStore';
import type { NotificationItem } from '../../types';
import styles from './styles.module.css';

const { Sider, Header, Content } = AntLayout;

const menuItems = [
  { key: '/', icon: <DashboardOutlined />, label: '首页' },
  {
    key: 'contract-basic',
    icon: <DatabaseOutlined />,
    label: '基础数据管理',
    children: [
      { key: '/contract/basic/cooperation', icon: <TeamOutlined />, label: '单位管理' },
      { key: '/contract/basic/project', icon: <ProjectOutlined />, label: '项目管理' },
      { key: '/contract/basic/dictionary', icon: <BookOutlined />, label: '数据字典' },
    ],
  },
  {
    key: 'contract-bidding',
    icon: <SolutionOutlined />,
    label: '招标管理',
    children: [
      { key: '/contract/bidding/document', icon: <FileAddOutlined />, label: '招标文件' },
      { key: '/contract/bidding/clarification', icon: <FileTextOutlined />, label: '答疑补遗文件' },
      { key: '/contract/bidding/registration', icon: <UsergroupAddOutlined />, label: '报名管理' },
      { key: '/contract/bidding/evaluation', icon: <TrophyOutlined />, label: '评标结果' },
      { key: '/contract/bidding/award-notice', icon: <CheckCircleOutlined />, label: '中标通知' },
      { key: '/contract/bidding/guarantee-notice', icon: <SafetyOutlined />, label: '中标担保办理通知' },
      { key: '/contract/bidding/deposit-refund', icon: <RollbackOutlined />, label: '投标保证金退还' },
    ],
  },
  { key: '/contract/template', icon: <CopyOutlined />, label: '合同范本管理' },
  {
    key: 'contract-draft-approval',
    icon: <EditOutlined />,
    label: '合同起草与审批',
    children: [
      { key: '/contract/draft', icon: <FileTextOutlined />, label: '合同起草' },
      { key: '/contract/approval', icon: <AuditOutlined />, label: '合同审批' },
    ],
  },
  {
    key: 'contract-performance',
    icon: <CheckCircleOutlined />,
    label: '合同履约管理',
    children: [
      { key: '/contract/performance/progress', icon: <DashboardOutlined />, label: '履约进度跟踪' },
      { key: '/contract/performance/issues', icon: <ExclamationCircleOutlined />, label: '履约问题记录' },
      { key: '/contract/performance/evaluation', icon: <TrophyOutlined />, label: '履约评价' },
    ],
  },
  {
    key: 'contract-change',
    icon: <SwapOutlined />,
    label: '合同变更管理',
    children: [
      { key: '/contract/change', icon: <SwapOutlined />, label: '合同变更' },
      { key: '/contract/renewal', icon: <FileTextOutlined />, label: '合同续签' },
      { key: '/contract/status-adjust', icon: <RollbackOutlined />, label: '合同终止流程' },
    ],
  },
  {
    key: 'contract-receipt',
    icon: <DollarOutlined />,
    label: '收款管理',
    children: [
      { key: '/contract/receipt/plan', icon: <CalendarOutlined />, label: '收款计划' },
      { key: '/contract/receipt/invoice', icon: <FileTextOutlined />, label: '合同开票' },
      { key: '/contract/receipt/collection', icon: <DollarOutlined />, label: '合同收款' },
      { key: '/contract/receipt/settlement', icon: <CheckCircleOutlined />, label: '合同结算' },
    ],
  },
  {
    key: 'contract-payment',
    icon: <PayCircleOutlined />,
    label: '付款管理',
    children: [
      { key: '/contract/payment/plan', icon: <CalendarOutlined />, label: '付款计划' },
      { key: '/contract/payment/payment', icon: <PayCircleOutlined />, label: '合同付款' },
      { key: '/contract/payment/settlement', icon: <CheckCircleOutlined />, label: '合同结算' },
    ],
  },
  {
    key: 'contract-deposit',
    icon: <SafetyCertificateOutlined />,
    label: '履约保证金管理',
    children: [
      { key: '/contract/deposit/collection', icon: <DollarOutlined />, label: '履约保证金收取' },
      { key: '/contract/deposit/refund', icon: <RollbackOutlined />, label: '履约保证金退还' },
    ],
  },
  {
    key: 'contract-warning',
    icon: <AlertOutlined />,
    label: '预警与消息通知',
    children: [
      { key: '/contract/warning/rules', icon: <SettingOutlined />, label: '预警规则配置' },
      { key: '/contract/warning/notifications', icon: <BellOutlined />, label: '消息通知中心' },
      { key: '/contract/warning/dashboard', icon: <DashboardOutlined />, label: '首页预警看板' },
    ],
  },
  { key: '/contract/report', icon: <BarChartOutlined />, label: '统计报表' },
  { key: '/contract/system', icon: <SettingOutlined />, label: '系统管理与配置' },
];

const NOTIFICATION_ICON: Record<string, React.ReactNode> = {
  approval: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
  warning: <ExclamationCircleOutlined style={{ color: '#fa8c16' }} />,
  system: <InfoCircleOutlined style={{ color: '#1677ff' }} />,
  expire: <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />,
};

const breadcrumbMap: Record<string, string> = {
  '/': '首页',
  '/settings': '个人中心',
  // 基础数据管理
  '/contract/basic/cooperation': '单位管理',
  '/contract/basic/project': '项目管理',
  '/contract/basic/dictionary': '数据字典',
  // 招标管理
  '/contract/bidding/document': '招标文件',
  '/contract/bidding/clarification': '答疑补遗文件',
  '/contract/bidding/registration': '报名管理',
  '/contract/bidding/evaluation': '评标结果',
  '/contract/bidding/award-notice': '中标通知',
  '/contract/bidding/guarantee-notice': '中标担保办理通知',
  '/contract/bidding/deposit-refund': '投标保证金退还',
  // 合同范本管理
  '/contract/template': '合同范本管理',
  // 合同起草与审批
  '/contract/draft': '合同起草',
  '/contract/draft/edit': '合同信息编辑',
  '/contract/draft/detail': '合同详情',
  '/contract/draft/content': '正文起草',
  '/contract/approval': '合同审批',
  '/contract/approval/edit': '合同信息填写',
  '/contract/approval/detail': '合同详情',
  // 合同履约管理
  '/contract/performance/progress': '履约进度跟踪',
  '/contract/performance/issues': '履约问题记录',
  '/contract/performance/evaluation': '履约评价',
  // 合同变更管理
  '/contract/change': '合同变更',
  '/contract/change/create': '新建合同变更',
  '/contract/change/edit': '编辑合同变更',
  '/contract/change/detail': '合同变更详情',
  '/contract/renewal': '合同续签',
  '/contract/status-adjust': '合同终止流程',
  // 收款管理
  '/contract/receipt/plan': '收款计划',
  '/contract/receipt/invoice': '合同开票',
  '/contract/receipt/collection': '合同收款',
  '/contract/receipt/settlement': '合同结算',
  // 付款管理
  '/contract/payment': '付款管理',
  '/contract/payment/plan': '付款计划',
  '/contract/payment/payment': '合同付款',
  '/contract/payment/settlement': '合同结算',
  // 履约保证金管理
  '/contract/deposit': '履约保证金管理',
  '/contract/deposit/collection': '履约保证金收取',
  '/contract/deposit/refund': '履约保证金退还',
  // 预警与消息通知
  '/contract/warning/rules': '预警规则配置',
  '/contract/warning/notifications': '消息通知中心',
  '/contract/warning/dashboard': '首页预警看板',
  // 统计报表
  '/contract/report': '统计报表',
  // 系统管理与配置
  '/contract/system': '系统管理与配置',
};

const breadcrumbParentMap: Record<string, string> = {
  // 基础数据管理
  '/contract/basic/cooperation': '基础数据管理',
  '/contract/basic/project': '基础数据管理',
  '/contract/basic/dictionary': '基础数据管理',
  // 招标管理
  '/contract/bidding/document': '招标管理',
  '/contract/bidding/clarification': '招标管理',
  '/contract/bidding/registration': '招标管理',
  '/contract/bidding/evaluation': '招标管理',
  '/contract/bidding/award-notice': '招标管理',
  '/contract/bidding/guarantee-notice': '招标管理',
  '/contract/bidding/deposit-refund': '招标管理',
  // 合同起草与审批
  '/contract/draft': '合同起草与审批',
  '/contract/draft/edit': '合同起草与审批',
  '/contract/draft/detail': '合同起草与审批',
  '/contract/draft/content': '合同起草与审批',
  '/contract/approval': '合同起草与审批',
  '/contract/approval/edit': '合同起草与审批',
  '/contract/approval/detail': '合同起草与审批',
  // 合同履约管理
  '/contract/performance/progress': '合同履约管理',
  '/contract/performance/issues': '合同履约管理',
  '/contract/performance/evaluation': '合同履约管理',
  // 合同变更管理
  '/contract/change': '合同变更管理',
  '/contract/change/create': '合同变更管理',
  '/contract/change/edit': '合同变更管理',
  '/contract/change/detail': '合同变更管理',
  '/contract/renewal': '合同变更管理',
  '/contract/status-adjust': '合同变更管理',
  // 收款管理
  '/contract/receipt/plan': '收款管理',
  '/contract/receipt/invoice': '收款管理',
  '/contract/receipt/collection': '收款管理',
  '/contract/receipt/settlement': '收款管理',
  // 付款管理
  '/contract/payment/plan': '付款管理',
  '/contract/payment/execution': '付款管理',
  // 履约保证金管理
  '/contract/deposit': '履约保证金管理',
  '/contract/deposit/collection': '履约保证金管理',
  '/contract/deposit/refund': '履约保证金管理',
  // 预警与消息通知
  '/contract/warning/rules': '预警与消息通知',
  '/contract/warning/notifications': '预警与消息通知',
  '/contract/warning/dashboard': '预警与消息通知',
};

// 路径到菜单 key 的映射（用于详情页等子路径）
const pathToMenuKeyMap: Record<string, string> = {
  // 招标管理相关
  '/contract/bidding/document/detail': '/contract/bidding/document',
  '/contract/bidding/clarification/detail': '/contract/bidding/clarification',
  '/contract/bidding/registration/detail': '/contract/bidding/registration',
  '/contract/bidding/evaluation/detail': '/contract/bidding/evaluation',
  '/contract/bidding/award-notice/detail': '/contract/bidding/award-notice',
  '/contract/bidding/guarantee-notice/detail': '/contract/bidding/guarantee-notice',
  '/contract/bidding/deposit-refund/detail': '/contract/bidding/deposit-refund',
  // 合同起草相关
  '/contract/draft/edit': '/contract/draft',
  '/contract/draft/detail': '/contract/draft',
  '/contract/draft/content': '/contract/draft',
  // 合同审批相关
  '/contract/approval/edit': '/contract/approval',
  '/contract/approval/detail': '/contract/approval',
  // 合同变更相关
  '/contract/change/create': '/contract/change',
  '/contract/change/edit': '/contract/change',
  '/contract/change/detail': '/contract/change',
  // 履约进度跟踪相关
  '/contract/performance/progress/detail': '/contract/performance/progress',
  '/contract/performance/progress/update': '/contract/performance/progress',
  // 履约问题记录相关
  '/contract/performance/issues/create': '/contract/performance/issues',
  '/contract/performance/issues/edit': '/contract/performance/issues',
  '/contract/performance/issues/detail': '/contract/performance/issues',
  // 履约评价相关
  '/contract/performance/evaluation/create': '/contract/performance/evaluation',
  '/contract/performance/evaluation/edit': '/contract/performance/evaluation',
  '/contract/performance/evaluation/detail': '/contract/performance/evaluation',
  // 付款管理相关
  '/contract/payment/plan/detail': '/contract/payment/plan',
  '/contract/payment/plan/edit': '/contract/payment/plan',
  '/contract/payment/plan/create': '/contract/payment/plan',
  '/contract/payment/payment/detail': '/contract/payment/payment',
  '/contract/payment/payment/edit': '/contract/payment/payment',
  '/contract/payment/payment/create': '/contract/payment/payment',
  '/contract/payment/settlement/detail': '/contract/payment/settlement',
  '/contract/payment/settlement/edit': '/contract/payment/settlement',
  '/contract/payment/settlement/create': '/contract/payment/settlement',
  // 收款管理相关
  '/contract/receipt/plan/detail': '/contract/receipt/plan',
  '/contract/receipt/plan/edit': '/contract/receipt/plan',
  '/contract/receipt/plan/create': '/contract/receipt/plan',
  '/contract/receipt/invoice/detail': '/contract/receipt/invoice',
  '/contract/receipt/invoice/edit': '/contract/receipt/invoice',
  '/contract/receipt/invoice/create': '/contract/receipt/invoice',
  '/contract/receipt/collection/detail': '/contract/receipt/collection',
  '/contract/receipt/collection/edit': '/contract/receipt/collection',
  '/contract/receipt/collection/create': '/contract/receipt/collection',
  // 收款管理 - 合同结算
  '/contract/receipt/settlement/detail': '/contract/receipt/settlement',
  '/contract/receipt/settlement/edit': '/contract/receipt/settlement',
  '/contract/receipt/settlement/create': '/contract/receipt/settlement',
};

// 获取当前路径对应的菜单 key
const getMenuKeyFromPath = (pathname: string): string => {
  // 先检查精确匹配
  if (pathToMenuKeyMap[pathname]) {
    return pathToMenuKeyMap[pathname];
  }
  // 检查路径前缀匹配（如 /contract/draft/detail/123）
  for (const prefix of Object.keys(pathToMenuKeyMap)) {
    if (pathname.startsWith(prefix + '/') || pathname === prefix) {
      return pathToMenuKeyMap[prefix];
    }
  }
  // 默认返回当前路径
  return pathname;
};

// 获取需要展开的父菜单 key
const getParentMenuKey = (menuKey: string): string[] => {
  // 合同起草与审批
  if (menuKey === '/contract/draft' || menuKey === '/contract/approval') {
    return ['contract-draft-approval'];
  }
  // 基础数据管理
  if (menuKey.startsWith('/contract/basic/')) {
    return ['contract-basic'];
  }
  // 招标管理
  if (menuKey.startsWith('/contract/bidding/')) {
    return ['contract-bidding'];
  }
  // 合同履约管理
  if (menuKey.startsWith('/contract/performance/')) {
    return ['contract-performance'];
  }
  // 合同变更管理
  if (menuKey.startsWith('/contract/change') || menuKey === '/contract/renewal' || menuKey === '/contract/status-adjust') {
    return ['contract-change'];
  }
  // 收款管理
  if (menuKey.startsWith('/contract/receipt/')) {
    return ['contract-receipt'];
  }
  // 付款管理
  if (menuKey.startsWith('/contract/payment/')) {
    return ['contract-payment'];
  }
  // 履约保证金管理
  if (menuKey.startsWith('/contract/deposit/')) {
    return ['contract-deposit'];
  }
  // 预警与消息通知
  if (menuKey.startsWith('/contract/warning/')) {
    return ['contract-warning'];
  }
  return [];
};

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const { notifications, readNotification, readAllNotifications } = useDashboardStore();

  const unreadCount = notifications.filter(n => !n.isRead).length;

  // 计算当前选中的菜单 key
  const currentMenuKey = getMenuKeyFromPath(location.pathname);

  // 根据当前路径自动展开父菜单
  useEffect(() => {
    const parentKeys = getParentMenuKey(currentMenuKey);
    if (parentKeys.length > 0 && !collapsed) {
      // 合并已有的 openKeys 和需要展开的父菜单
      const newOpenKeys = [...new Set([...openKeys, ...parentKeys])];
      if (newOpenKeys.length !== openKeys.length) {
        setOpenKeys(newOpenKeys);
      }
    }
  }, [currentMenuKey, collapsed]);

  const handleRefresh = useCallback((e: KeyboardEvent) => {
    if (e.key === 'F5') {
      e.preventDefault();
      window.location.href = '/';
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleRefresh);
    return () => window.removeEventListener('keydown', handleRefresh);
  }, [handleRefresh]);

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人中心',
      onClick: () => navigate('/settings'),
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout,
    },
  ];

  const notificationContent = (
    <div style={{ width: 320 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontWeight: 600 }}>消息提醒</span>
        {unreadCount > 0 && (
          <Button type="link" size="small" onClick={readAllNotifications}>
            全部已读
          </Button>
        )}
      </div>
      {notifications.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#bfbfbf', fontSize: 13, padding: '12px 0' }}>暂无消息</div>
      ) : (
        notifications.slice(0, 5).map((item: NotificationItem) => (
          <div
            key={item.id}
            style={{ cursor: 'pointer', padding: '8px 0', opacity: item.isRead ? 0.6 : 1, borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: 8 }}
            onClick={() => readNotification(item.id)}
          >
            <span style={{ flexShrink: 0 }}>{NOTIFICATION_ICON[item.type]}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: '#999', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {item.content.length > 20 ? item.content.slice(0, 20) + '...' : item.content}
              </div>
            </div>
            <span style={{ fontSize: 11, color: '#bbb', whiteSpace: 'nowrap', flexShrink: 0 }}>{item.createdAt}</span>
          </div>
        ))
      )}
    </div>
  );

  const breadcrumbItems = [
    { title: '首页' },
    ...(breadcrumbParentMap[location.pathname] ? [{ title: breadcrumbParentMap[location.pathname] }] : []),
    ...(breadcrumbMap[location.pathname] && location.pathname !== '/' ? [{ title: breadcrumbMap[location.pathname] }] : []),
  ];

  return (
    <ConfigProvider locale={zhCN}>
      <AntLayout style={{ height: '100vh', overflow: 'hidden' }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={240}
        style={{
          background: 'linear-gradient(180deg, #001529 0%, #002140 100%)',
          boxShadow: '2px 0 8px rgba(0,0,0,0.15)',
          height: '100vh',
          position: 'sticky',
          top: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            padding: collapsed ? 0 : '0 20px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            gap: 10,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              background: 'linear-gradient(135deg, #1677ff 0%, #4096ff 100%)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 16,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            Le
          </div>
          {!collapsed && (
            <span style={{ color: '#fff', fontSize: 15, fontWeight: 600, letterSpacing: 0.5 }}>
              Leatc合同管理系统
            </span>
          )}
        </div>

        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }} className={styles.sidebarMenuScroll}>
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[currentMenuKey]}
            openKeys={collapsed ? [] : openKeys}
            onOpenChange={(keys) => setOpenKeys(keys)}
            items={menuItems}
            onClick={handleMenuClick}
            style={{ borderRight: 0, marginTop: 4 }}
          />
        </div>
      </Sider>

      <AntLayout>
        <Header
          style={{
            padding: '0 24px',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 1px 4px rgba(0,21,41,0.08)',
            height: 48,
            lineHeight: '48px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ fontSize: 14 }}
            />
            <Breadcrumb items={breadcrumbItems} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Input.Search
              placeholder="搜索功能、流程、人员..."
              style={{ width: 280 }}
              allowClear
            />
            <Popover content={notificationContent} trigger="click" placement="bottomRight">
              <Badge count={unreadCount} size="small">
                <Button type="text" icon={<BellOutlined />} style={{ fontSize: 16 }} />
              </Badge>
            </Popover>
            <Button type="text" icon={<FullscreenOutlined />} onClick={handleFullscreen} style={{ fontSize: 15 }} />
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  cursor: 'pointer',
                  padding: '2px 8px',
                  borderRadius: 6,
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#f5f5f5')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <Avatar
                  src={user?.avatar}
                  icon={<UserOutlined />}
                  size="small"
                  style={{ backgroundColor: '#1677ff' }}
                />
                <span style={{ color: '#333', fontSize: 13 }}>{user?.username}</span>
              </div>
            </Dropdown>
          </div>
        </Header>

        <Content className={styles.mainContent}>
          <React.Suspense fallback={<div>加载中...</div>}>
            <Outlet />
          </React.Suspense>
        </Content>
      </AntLayout>
    </AntLayout>
    </ConfigProvider>
  );
}
