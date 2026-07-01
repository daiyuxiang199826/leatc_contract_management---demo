import { useEffect } from 'react';
import { Row, Col, Card, Spin, Button, Tag, Badge, Progress, App } from 'antd';
import {
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  TeamOutlined,
  BellOutlined,
  CalendarOutlined,
  WarningOutlined,
  DatabaseOutlined,
  FundProjectionScreenOutlined,
  RightOutlined,
} from '@ant-design/icons';
import { useDashboardStore } from '../../stores/dashboardStore';
import type { TodoItem, NotificationItem, ScheduleItem } from '../../types';

const PRIORITY_CONFIG: Record<string, { color: string; label: string }> = {
  urgent: { color: '#ff4d4f', label: '紧急' },
  normal: { color: '#fa8c16', label: '普通' },
  low: { color: '#d9d9d9', label: '低' },
};

const NOTIFICATION_ICON: Record<string, React.ReactNode> = {
  approval: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
  warning: <WarningOutlined style={{ color: '#fa8c16' }} />,
  system: <BellOutlined style={{ color: '#1677ff' }} />,
  expire: <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />,
};

export default function Home() {
  const { message } = App.useApp();
  const {
    todos, notifications, schedules, investmentProgress, investmentStats,
    isLoading, fetchAll, readNotification, readAllNotifications,
  } = useDashboardStore();

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const today = new Date();
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const dateStr = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日 ${weekDays[today.getDay()]}`;

  const statItems = [
    { label: '储备项目', value: investmentStats?.reserveProjectCount ?? 0, unit: '个', icon: <DatabaseOutlined /> },
    { label: '投资总额', value: investmentStats?.totalInvestment ?? 0, unit: '亿元', icon: <FundProjectionScreenOutlined /> },
    { label: '合作单位', value: investmentStats?.cooperationUnitCount ?? 0, unit: '家', icon: <TeamOutlined /> },
    { label: '待审批', value: investmentStats?.pendingApprovalCount ?? 0, unit: '项', icon: <ClockCircleOutlined /> },
  ];

  return (
    <div>
      <div
        style={{
          background: 'linear-gradient(135deg, #1677ff 0%, #4096ff 60%, #69b1ff 100%)',
          borderRadius: 12,
          padding: '28px 32px 24px',
          marginBottom: 16,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'absolute', bottom: -60, right: 120, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 600, color: '#fff', margin: 0 }}>
                欢迎回来，{localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!).username : '管理员'}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6, fontSize: 13 }}>{dateStr}</p>
            </div>
          </div>

          <Row gutter={16} style={{ marginTop: 20 }}>
            {statItems.map((item, index) => (
              <Col span={6} key={index}>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.15)',
                    borderRadius: 8,
                    padding: '14px 16px',
                    backdropFilter: 'blur(4px)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>{item.icon}</span>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{item.label}</span>
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>
                    {item.value}
                    <span style={{ fontSize: 12, fontWeight: 400, color: 'rgba(255,255,255,0.6)', marginLeft: 2 }}>{item.unit}</span>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} lg={14}>
          <Card
            title={<span><ClockCircleOutlined style={{ marginRight: 6 }} />待办事项 <Badge count={todos.length} style={{ marginLeft: 8 }} /></span>}
            size="small"
            extra={<Button type="link" size="small">查看全部<RightOutlined /></Button>}
            style={{ borderRadius: 8 }}
            styles={{ body: { padding: '0 16px 12px' } }}
          >
            {isLoading ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}><Spin size="small" /></div>
            ) : todos.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#bfbfbf', fontSize: 13, padding: '12px 0' }}>暂无待办</div>
            ) : (
              todos.slice(0, 5).map((item: TodoItem) => (
                <div
                  key={item.id}
                  style={{ padding: '10px 0', display: 'flex', alignItems: 'center', borderBottom: '1px solid #f0f0f0' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                    <span style={{
                      width: 6, height: 6, borderRadius: '50%',
                      background: PRIORITY_CONFIG[item.priority]?.color,
                      flexShrink: 0,
                    }} />
                    <span style={{ fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</span>
                    <Tag color={PRIORITY_CONFIG[item.priority]?.color} style={{ marginLeft: 4, fontSize: 11, flexShrink: 0 }}>
                      {PRIORITY_CONFIG[item.priority]?.label}
                    </Tag>
                  </div>
                  <span style={{ fontSize: 12, color: '#999', marginLeft: 8, marginRight: 8, whiteSpace: 'nowrap', flexShrink: 0 }}>
                    剩余{item.deadline}
                  </span>
                  <Button type="primary" size="small" onClick={() => message.info('办理功能开发中')}>
                    办理
                  </Button>
                </div>
              ))
            )}
          </Card>
        </Col>

        <Col xs={24} lg={10}>
          <Card
            title={<span><BellOutlined style={{ marginRight: 6 }} />消息提醒 {unreadCount > 0 && <Badge count={unreadCount} style={{ marginLeft: 8 }} />}</span>}
            size="small"
            extra={unreadCount > 0 ? <Button type="link" size="small" onClick={readAllNotifications}>全部已读</Button> : null}
            style={{ borderRadius: 8 }}
            styles={{ body: { padding: '0 16px 12px' } }}
          >
            {isLoading ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}><Spin size="small" /></div>
            ) : notifications.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#bfbfbf', fontSize: 13, padding: '12px 0' }}>暂无消息</div>
            ) : (
              notifications.slice(0, 5).map((item: NotificationItem) => (
                <div
                  key={item.id}
                  style={{ padding: '10px 0', cursor: 'pointer', opacity: item.isRead ? 0.5 : 1, borderBottom: '1px solid #f0f0f0' }}
                  onClick={() => readNotification(item.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, flex: 1 }}>
                    <span style={{ marginTop: 2 }}>{NOTIFICATION_ICON[item.type]}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: item.isRead ? 400 : 500 }}>
                        {item.title}
                        {!item.isRead && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#1677ff', display: 'inline-block', marginLeft: 6 }} />}
                      </div>
                      <div style={{ fontSize: 12, color: '#999', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.content}
                      </div>
                    </div>
                    <span style={{ fontSize: 11, color: '#bbb', whiteSpace: 'nowrap', flexShrink: 0 }}>{item.createdAt}</span>
                  </div>
                </div>
              ))
            )}
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={10}>
          <Card
            title={<span><FundProjectionScreenOutlined style={{ marginRight: 6 }} />投资项目进度</span>}
            size="small"
            style={{ borderRadius: 8 }}
            styles={{ body: { padding: '16px 20px' } }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {investmentProgress.map((item) => {
                const percent = item.total > 0 ? Math.round((item.value / item.total) * 100) : 0;
                return (
                  <div key={item.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, color: '#333', fontWeight: 500 }}>{item.label}</span>
                      <span style={{ fontSize: 12, color: '#999' }}>{item.value}/{item.total} <span style={{ color: item.color, fontWeight: 600 }}>{percent}%</span></span>
                    </div>
                    <Progress
                      percent={percent}
                      showInfo={false}
                      strokeColor={item.color}
                      railColor="#f0f0f0"
                      size="small"
                    />
                  </div>
                );
              })}
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={14}>
          <Card
            size="small"
            style={{ borderRadius: 8 }}
            styles={{ body: { padding: 0 } }}
          >
            <div style={{ padding: '12px 16px', borderTop: '1px solid #f0f0f0' }}>
              <span style={{ fontWeight: 600, fontSize: 14 }}><CalendarOutlined style={{ marginRight: 6 }} />今日日程</span>
            </div>
            <div style={{ padding: '4px 16px 12px' }}>
              {schedules.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#bfbfbf', fontSize: 13, padding: '8px 0' }}>今日暂无日程</div>
              ) : (
                schedules.map((item: ScheduleItem, index: number) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex', alignItems: 'flex-start', gap: 12,
                      padding: '8px 0',
                      borderBottom: index < schedules.length - 1 ? '1px dashed #f0f0f0' : 'none',
                    }}
                  >
                    <div style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center',
                      minWidth: 48, flexShrink: 0,
                    }}>
                      <span style={{ fontSize: 12, color: '#1677ff', fontWeight: 500, whiteSpace: 'nowrap' }}>{item.startTime}</span>
                      <div style={{ width: 1, height: 8, background: '#d9d9d9', margin: '2px 0' }} />
                      <span style={{ fontSize: 11, color: '#999', whiteSpace: 'nowrap' }}>{item.endTime}</span>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, color: '#333' }}>{item.title}</div>
                      <div style={{ fontSize: 12, color: '#999', marginTop: 2 }}>{item.location}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
