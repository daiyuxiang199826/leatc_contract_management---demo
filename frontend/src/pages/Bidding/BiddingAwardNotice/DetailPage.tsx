import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useBiddingAwardNoticeStore } from '../../../stores/biddingAwardNoticeStore';
import { AwardNoticeDetail } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '../../../styles/listPage';
import '../../../styles/listPage.css';

export default function DetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { currentAwardNotice, listLoading, detailLoading, mutationLoading, fetchAwardNoticeById, removeBiddingAwardNotice } = useBiddingAwardNoticeStore();
  const { message, modal } = App.useApp();

  useEffect(() => {
    if (id) {
      fetchAwardNoticeById(id);
    }
  }, [id, fetchAwardNoticeById]);

  const handleDelete = () => {
    modal.confirm({
      title: '确认删除',
      content: '删除后无法恢复，确定要删除吗？',
      onOk: async () => {
        try {
          await removeBiddingAwardNotice(id!);
          message.success('删除成功');
          navigate('/contract/bidding/award-notice');
        } catch {
          // Store 已设置 error
        }
      },
    });
  };

  // 加载中
  if (listLoading || detailLoading) return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  // 无数据
  if (!currentAwardNotice) return <div style={{ padding: 24 }}>数据不存在</div>;

  const canEdit = currentAwardNotice.status === 'draft' || currentAwardNotice.status === 'rejected';
  const canDelete = currentAwardNotice.status === 'draft';

  return (
    <div style={listContainerStyle}>
      {/* 页头 */}
      <div style={pageHeaderStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/contract/bidding/award-notice')}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>中标通知详情</span>
        </div>
        <Space>
          {canEdit && (
            <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/contract/bidding/award-notice/edit/${id}`)}>
              编辑
            </Button>
          )}
          {canDelete && (
            <Button danger icon={<DeleteOutlined />} onClick={handleDelete} loading={mutationLoading}>
              删除
            </Button>
          )}
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <AwardNoticeDetail data={currentAwardNotice} />
      </div>
    </div>
  );
}