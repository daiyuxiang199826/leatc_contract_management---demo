import { useState, useEffect, useRef } from 'react';
import {
  Card, Form, Input, Button, Avatar, App, Descriptions, Tag, Space,
} from 'antd';
import type { FormInstance } from 'antd';
import {
  UserOutlined, MailOutlined, PhoneOutlined,
  TeamOutlined, SafetyOutlined, LockOutlined,
  EditOutlined, CheckOutlined, CloseOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { useAuthStore } from '../../stores/authStore';

export default function PersonalCenter() {
  const { user, logout, updateProfile } = useAuthStore();
  const { message } = App.useApp();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const editFormRef = useRef<FormInstance>(null);

  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const passwordFormRef = useRef<FormInstance>(null);

  useEffect(() => {
    if (editing && editFormRef.current) {
      editFormRef.current.setFieldsValue({
        email: user?.email || '',
        phone: user?.phone || '',
        department: user?.department || '',
        position: user?.position || '',
      });
    }
  }, [editing, user]);

  const handleSave = async () => {
    if (!editFormRef.current) return;
    try {
      const values = await editFormRef.current.validateFields();
      setSaving(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 500));
        updateProfile(values);
        message.success('保存成功');
        setEditing(false);
      } finally {
        setSaving(false);
      }
    } catch { /* 校验失败 */ }
  };

  const handleChangePassword = async () => {
    if (!passwordFormRef.current) return;
    try {
      const values = await passwordFormRef.current.validateFields();
      if (values.newPassword !== values.confirmPassword) {
        message.error('两次输入的密码不一致');
        return;
      }
      setPasswordLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 600));
        message.success('密码修改成功');
        setPasswordOpen(false);
      } finally {
        setPasswordLoading(false);
      }
    } catch { /* 校验失败 */ }
  };

  const handleLogout = async () => {
    try {
      await logout();
      message.success('已退出登录');
    } catch {
      message.error('退出失败');
    }
  };

  const infoItems = [
    { label: '用户名', value: user?.username, icon: <UserOutlined /> },
    { label: '角色', value: user?.role, icon: <SafetyOutlined /> },
    { label: '邮箱', value: user?.email, icon: <MailOutlined /> },
    { label: '手机号', value: user?.phone, icon: <PhoneOutlined /> },
    { label: '部门', value: user?.department, icon: <TeamOutlined /> },
    { label: '职位', value: user?.position, icon: <SafetyOutlined /> },
  ];

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <Card styles={{ body: { padding: 0 } }} style={{ borderRadius: 12, overflow: 'hidden', border: 'none', boxShadow: '0 1px 8px rgba(0,0,0,0.08)' }}>
        <div style={{ background: 'linear-gradient(135deg, #1677ff 0%, #4096ff 60%, #69b1ff 100%)', padding: '32px 32px 28px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: -30, right: -30, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ position: 'absolute', bottom: -40, right: 80, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, position: 'relative', zIndex: 1 }}>
            <Avatar src={user?.avatar} icon={<UserOutlined />} size={80} style={{ backgroundColor: 'rgba(255,255,255,0.2)', border: '3px solid rgba(255,255,255,0.4)', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 22, fontWeight: 600, color: '#fff', lineHeight: 1.3 }}>{user?.username}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                <Tag color="rgba(255,255,255,0.25)" style={{ color: '#fff', border: 'none', margin: 0, fontSize: 12 }}>{user?.role}</Tag>
                {user?.department && <Tag color="rgba(255,255,255,0.15)" style={{ color: 'rgba(255,255,255,0.85)', border: 'none', margin: 0, fontSize: 12 }}>{user.department}</Tag>}
              </div>
              {user?.email && <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 6 }}><MailOutlined style={{ marginRight: 4 }} />{user.email}</div>}
            </div>
          </div>
        </div>

        <div style={{ padding: '24px 32px 28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#1d39c4' }}>基本信息</div>
            {!editing ? (
              <Button type="primary" ghost icon={<EditOutlined />} onClick={() => setEditing(true)}>编辑</Button>
            ) : (
              <Space>
                <Button icon={<CloseOutlined />} onClick={() => setEditing(false)}>取消</Button>
                <Button type="primary" icon={<CheckOutlined />} loading={saving} onClick={handleSave}>保存</Button>
              </Space>
            )}
          </div>
          {!editing ? (
            <Descriptions column={2} colon={false} labelStyle={{ color: '#8c8c8c', fontSize: 13, paddingBottom: 12 }} contentStyle={{ color: '#262626', fontSize: 13, fontWeight: 500, paddingBottom: 12 }}>
              {infoItems.map((item) => (
                <Descriptions.Item key={item.label} label={<span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>{item.icon}<span>{item.label}</span></span>}>
                  {item.value || <span style={{ color: '#bfbfbf' }}>未设置</span>}
                </Descriptions.Item>
              ))}
            </Descriptions>
          ) : (
            <Form ref={editFormRef} layout="vertical">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 24px' }}>
                <Form.Item label="用户名"><Input value={user?.username} disabled prefix={<UserOutlined />} style={{ background: '#fafafa' }} /></Form.Item>
                <Form.Item label="角色"><Input value={user?.role} disabled prefix={<SafetyOutlined />} style={{ background: '#fafafa' }} /></Form.Item>
                <Form.Item name="email" label="邮箱" rules={[{ type: 'email', message: '请输入有效的邮箱地址' }]}><Input prefix={<MailOutlined />} placeholder="请输入邮箱" /></Form.Item>
                <Form.Item name="phone" label="手机号" rules={[{ pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' }]}><Input prefix={<PhoneOutlined />} placeholder="请输入手机号" /></Form.Item>
                <Form.Item name="department" label="部门"><Input prefix={<TeamOutlined />} placeholder="请输入部门" /></Form.Item>
                <Form.Item name="position" label="职位"><Input prefix={<SafetyOutlined />} placeholder="请输入职位" /></Form.Item>
              </div>
            </Form>
          )}
        </div>
      </Card>

      <Card style={{ marginTop: 16, borderRadius: 12, border: 'none', boxShadow: '0 1px 8px rgba(0,0,0,0.08)' }} styles={{ body: { padding: 0 } }}>
        <div onClick={() => { if (!passwordOpen) setPasswordOpen(true); }} style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: passwordOpen ? 'default' : 'pointer', transition: 'background 0.2s' }} onMouseEnter={(e) => { if (!passwordOpen) e.currentTarget.style.background = '#fafafa'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: '#fff7e6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><LockOutlined style={{ color: '#fa8c16', fontSize: 16 }} /></div>
            <span style={{ fontWeight: 500, color: '#333', fontSize: 14 }}>修改密码</span>
          </div>
          {!passwordOpen && <span style={{ color: '#bfbfbf', fontSize: 12 }}>点击展开</span>}
        </div>
        {passwordOpen && (
          <div style={{ padding: '0 24px 20px', borderTop: '1px solid #f0f0f0' }}>
            <Form ref={passwordFormRef} layout="vertical" style={{ marginTop: 16, maxWidth: 400 }}>
              <Form.Item name="oldPassword" label="旧密码" rules={[{ required: true, message: '请输入旧密码' }]}><Input.Password prefix={<LockOutlined />} placeholder="请输入旧密码" /></Form.Item>
              <Form.Item name="newPassword" label="新密码" rules={[{ required: true, message: '请输入新密码' }, { min: 6, message: '密码至少6位' }]}><Input.Password prefix={<LockOutlined />} placeholder="请输入新密码" /></Form.Item>
              <Form.Item name="confirmPassword" label="确认新密码" dependencies={['newPassword']} rules={[{ required: true, message: '请确认新密码' }, ({ getFieldValue }) => ({ validator(_, value) { if (!value || getFieldValue('newPassword') === value) { return Promise.resolve(); } return Promise.reject(new Error('两次输入的密码不一致')); } })]}><Input.Password prefix={<LockOutlined />} placeholder="请再次输入新密码" /></Form.Item>
              <div style={{ display: 'flex', gap: 8 }}>
                <Button type="primary" loading={passwordLoading} onClick={handleChangePassword}>确认修改</Button>
                <Button onClick={() => setPasswordOpen(false)}>收起</Button>
              </div>
            </Form>
          </div>
        )}
      </Card>

      <Card style={{ marginTop: 16, borderRadius: 12, border: 'none', boxShadow: '0 1px 8px rgba(0,0,0,0.08)' }} styles={{ body: { padding: 0 } }}>
        <div onClick={handleLogout} style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#fff1f0'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: '#fff1f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><LogoutOutlined style={{ color: '#ff4d4f', fontSize: 16 }} /></div>
            <div>
              <div style={{ fontWeight: 500, color: '#ff4d4f', fontSize: 14 }}>退出登录</div>
              <div style={{ fontSize: 12, color: '#999' }}>退出当前账号</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}