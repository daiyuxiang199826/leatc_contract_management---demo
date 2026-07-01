import { useState } from 'react';
import { Tabs, Empty, Pagination, Avatar } from 'antd';
import type { FlowComment } from '@/types';
import styles from './FlowComments.module.css';

interface FlowCommentsProps {
  comments: FlowComment[];
}

const PAGE_SIZE = 10;

export function FlowComments({ comments }: FlowCommentsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'mine'>('all');
  const [page, setPage] = useState(1);

  const myComments = comments.filter((c) => c.isMine);
  const currentList = activeTab === 'mine' ? myComments : comments;

  const paginatedList = currentList.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const renderList = () => {
    if (currentList.length === 0) {
      return <Empty description="暂无流转意见" image={Empty.PRESENTED_IMAGE_SIMPLE} />;
    }

    return (
      <div>
        <div className={styles.flowCommentList}>
          {paginatedList.map((comment) => (
            <div key={comment.id} className={`${styles.flowCommentItem} ${comment.isMine ? styles.flowCommentMine : ''}`}>
              <div className={styles.flowCommentHeader}>
                <Avatar size={32} src={comment.avatar}>
                  {comment.author.charAt(0)}
                </Avatar>
                <div className={styles.flowCommentAuthorInfo}>
                  <span className={styles.flowCommentAuthor}>{comment.author}</span>
                  <span className={styles.flowCommentDept}>{comment.department}</span>
                </div>
                <div className={styles.flowCommentNode}>{comment.nodeName}</div>
              </div>
              <div className={styles.flowCommentTime}>{comment.timestamp}</div>
              <div className={styles.flowCommentContent}>{comment.content}</div>
              <div className={styles.flowCommentFooter}>
                {comment.actionLink && (
                  <span className={styles.flowCommentAction}>→ {comment.actionLink}</span>
                )}
                <span className={styles.flowCommentReceivers}>接收人：{comment.receivers.join('，')}</span>
              </div>
            </div>
          ))}
        </div>

        {currentList.length > PAGE_SIZE && (
          <Pagination
            size="small"
            current={page}
            pageSize={PAGE_SIZE}
            total={currentList.length}
            onChange={(p) => setPage(p)}
            showSizeChanger
            pageSizeOptions={[10, 20, 50]}
            showTotal={(total) => `共 ${total} 条`}
          />
        )}
      </div>
    );
  };

  return (
    <Tabs
      activeKey={activeTab}
      onChange={(key) => { setActiveTab(key as 'all' | 'mine'); setPage(1); }}
      size="small"
      items={[
        { key: 'all', label: '流转意见', children: renderList() },
        { key: 'mine', label: '与我相关', children: renderList() },
      ]}
    />
  );
}