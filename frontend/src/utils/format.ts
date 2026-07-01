// 格式化工具函数

// 格式化金额
export function formatAmount(
  amount: number,
  options?: {
    showSymbol?: boolean; // 是否显示货币符号（默认 false）
    decimals?: number; // 小数位数（默认 2）
  }
): string {
  const { showSymbol = false, decimals = 2 } = options || {};

  // 处理 NaN 或 undefined
  if (amount === undefined || amount === null || isNaN(amount)) {
    return showSymbol ? '¥0.00' : '0.00';
  }

  // 格式化数字
  const formatted = amount.toFixed(decimals);

  // 添加千分位分隔符
  const parts = formatted.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  const result = parts.join('.');

  // 是否显示货币符号
  return showSymbol ? `¥${result}` : result;
}

// 格式化日期
export function formatDate(date: string | Date, format?: string): string {
  if (!date) return '';

  // 使用 dayjs 格式化（如果项目中已安装）
  // 这里使用简单的格式化
  const d = typeof date === 'string' ? new Date(date) : date;

  if (isNaN(d.getTime())) return '';

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');

  if (format === 'yyyy-MM-dd') {
    return `${year}-${month}-${day}`;
  }

  // 默认格式：yyyy-MM-dd HH:mm:ss
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

// 格式化百分比
export function formatPercent(value: number, decimals?: number): string {
  const d = decimals || 2;

  if (value === undefined || value === null || isNaN(value)) {
    return '0.00%';
  }

  return `${value.toFixed(d)}%`;
}