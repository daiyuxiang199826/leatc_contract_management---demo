import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button, App } from 'antd';
import { RocketOutlined, UserOutlined } from '@ant-design/icons';
import { useAuthStore } from '../../stores/authStore';
import styles from './styles.module.css';

export default function Login() {
  const { message } = App.useApp();
  const [username, setUsername] = useState('admin');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleLogin = async () => {
    if (!username.trim()) {
      message.warning('请输入用户名');
      return;
    }

    setLoading(true);
    try {
      await login(username);
      message.success('登录成功');
      navigate('/');
    } catch {
      message.error('登录失败');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className={styles.loginBg} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div
        style={{
          width: 420,
          padding: 48,
          background: 'rgba(255,255,255,0.95)',
          borderRadius: 16,
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              width: 72,
              height: 72,
              margin: '0 auto 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <RocketOutlined style={{ fontSize: 36, color: '#fff' }} />
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1a1a2e', margin: 0 }}>
            Leatc合同管理系统
          </h1>
          <p style={{ color: '#666', marginTop: 8, fontSize: 14 }}>
            快速构建，无限可能
          </p>
        </div>

        <div style={{ marginBottom: 32 }}>
          <label
            style={{ display: 'block', marginBottom: 8, color: '#333', fontWeight: 500 }}
          >
            用户名
          </label>
          <Input
            size="large"
            placeholder="输入用户名即可登录"
            prefix={<UserOutlined style={{ color: '#999' }} />}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{ borderRadius: 8, height: 48 }}
            autoFocus
          />
        </div>

        <Button
          type="primary"
          size="large"
          block
          loading={loading}
          onClick={handleLogin}
          style={{
            height: 48,
            borderRadius: 8,
            fontSize: 16,
            fontWeight: 600,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
          }}
        >
          {loading ? '登录中...' : '一键登录'}
        </Button>

        <div
          style={{
            marginTop: 24,
            padding: 16,
            background: '#f8f9fa',
            borderRadius: 8,
            fontSize: 13,
            color: '#666',
          }}
        >
          <div style={{ fontWeight: 500, marginBottom: 4, color: '#333' }}>
            演示账号：
          </div>
          <div>可输入 admin / developer / test 任一用户名体验</div>
        </div>
      </div>
    </div>
  );
}
