/**
 * 占位页面组件
 * 用于尚未开发的功能模块，显示"功能开发中"提示
 */
import { Result, Button } from 'antd';
import { useNavigate } from 'react-router-dom';

interface PlaceholderPageProps {
  title?: string;
}

export default function PlaceholderPage({ title = '此功能' }: PlaceholderPageProps) {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
      background: '#fff'
    }}>
      <Result
        status="info"
        title={`${title}开发中`}
        subTitle="该功能模块正在开发中，敬请期待"
        extra={
          <Button type="primary" onClick={() => navigate(-1)}>
            返回上一页
          </Button>
        }
      />
    </div>
  );
}
