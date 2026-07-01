import type { ProcessNode, ProcessNodeStatus } from '@/types';
import styles from './ProcessDiagram.module.css';

interface ProcessDiagramProps {
  nodes: ProcessNode[];
}

const STATUS_CONFIG: Record<ProcessNodeStatus, { borderColor: string; headerBg: string; headerColor: string }> = {
  pending: { borderColor: '#1890ff', headerBg: '#1890ff', headerColor: '#fff' },
  current: { borderColor: '#fa8c16', headerBg: '#fa8c16', headerColor: '#fff' },
  completed: { borderColor: '#52c41a', headerBg: '#52c41a', headerColor: '#fff' },
  terminated: { borderColor: '#ff4d4f', headerBg: '#ff4d4f', headerColor: '#fff' },
};

export function ProcessDiagram({ nodes }: ProcessDiagramProps) {
  if (nodes.length === 0) return null;

  return (
    <div className={styles.diagram}>
      <div className={styles.nodeList}>
        {nodes.map((node, index) => {
          const config = STATUS_CONFIG[node.status];
          const showArrow = index < nodes.length - 1;
          const arrowActive = node.status === 'completed';

          return (
            <div key={node.id} className={styles.nodeItem}>
              {/* 节点卡片 */}
              <div
                className={`${styles.nodeCard} ${node.status === 'current' ? styles.nodeCardCurrent : ''}`}
                style={{ borderColor: config.borderColor }}
                data-status={node.status}
                data-node-type={node.nodeType}
              >
                {/* 标题栏 */}
                <div
                  className={styles.nodeHeader}
                  style={{ backgroundColor: config.headerBg, color: config.headerColor }}
                >
                  {node.name}
                </div>
                {/* 内容区 */}
                <div className={styles.nodeBody}>
                  {node.assignees && node.assignees.length > 0 ? (
                    <div className={styles.nodeAssignees}>
                      {node.assignees.join('，')}
                    </div>
                  ) : (
                    <div className={styles.nodeRoleName}>{node.roleName}</div>
                  )}
                  {node.completedAt && (
                    <div className={styles.nodeTime}>{node.completedAt}</div>
                  )}
                </div>
                {/* 状态栏 - 所有节点统一显示 */}
                <div className={styles.nodeStatusBar}>
                  {node.statusCount ? (
                    <>
                      <span>未操作({node.statusCount.unviewed})</span>
                      <span className={styles.statusDivider}>|</span>
                      <span className={styles.statusViewed}>已查看({node.statusCount.viewed})</span>
                      <span className={styles.statusDivider}>|</span>
                      <span className={styles.statusOperated}>已操作({node.statusCount.operated})</span>
                    </>
                  ) : (
                    <span style={{ color: '#d9d9d9' }}>-</span>
                  )}
                </div>
              </div>

              {/* 箭头 */}
              {showArrow && (
                <div className={`${styles.arrow} ${arrowActive ? styles.arrowActive : ''}`}>
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    <path d="M0 12 L22 12 M18 8 L22 12 L18 16" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}