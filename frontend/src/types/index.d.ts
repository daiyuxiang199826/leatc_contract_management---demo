export type WorkflowStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'withdrawn' | 'voided' | 'completed';

export interface User {
  id: string;
  username: string;
  avatar: string;
  role: string;
  email?: string;
  phone?: string;
  department?: string;
  position?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface Project {
  id: string;
  name: string;
  code: string;
  manager: string;
  category: '研发' | '设计' | '测试' | '运维';
  status: WorkflowStatus;
  startDate: string;
  description: string;
}

export interface TodoItem {
  id: string;
  title: string;
  priority: 'urgent' | 'normal' | 'low';
  sender: string;
  deadline: string;
  type: string;
  status: 'pending' | 'processing' | 'completed';
}

export interface NotificationItem {
  id: string;
  title: string;
  content: string;
  type: 'approval' | 'warning' | 'system' | 'expire';
  isRead: boolean;
  createdAt: string;
}

export interface ScheduleItem {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  location: string;
}

export interface InvestmentProgress {
  label: string;
  value: number;
  total: number;
  color: string;
}

export interface InvestmentStats {
  reserveProjectCount: number;
  totalInvestment: number;
  cooperationUnitCount: number;
  pendingApprovalCount: number;
}

/**
 * 合同状态
 * - drafting: 起草中（正文起草阶段）
 * - pending_approval: 待发起（正文已完成，等待填写信息发起审批）
 * - draft: 草稿（信息已填写部分，未提交）
 * - pending: 审批中
 * - approved: 已通过
 * - rejected: 已驳回
 * - terminated: 已终止
 * - completed: 已完成
 */
export type ContractStatus = 'drafting' | 'pending_approval' | 'draft' | 'pending' | 'approved' | 'rejected' | 'terminated' | 'completed';

export type PaymentType = 'receipt' | 'payment';

export type PriceType = 'total' | 'unit' | 'rate';

export type ContractPartyRole = 'partyA' | 'partyB' | 'partyC' | 'other';

export type DepositPaymentMethod = 'cash' | 'guarantee' | 'cash_and_guarantee';

export interface ContractParty {
  id: string;
  role: ContractPartyRole;
  unitId: string;
  unitName: string;
  contactPerson?: string;
  contactPhone?: string;
  representative?: string;
  signLocation?: string;
}

export interface ContractAmount {
  priceType: PriceType;
  signAmount?: number;
  isTaxIncluded?: boolean;
  taxRate?: number;
  taxAmount?: number;
  excludeTaxAmount?: number;
  unitPrice?: number;
  measureUnit?: string;
  estimatedQuantity?: number;
  estimatedTotalAmount?: number;
  maxLimit?: number;
  feeRate?: number;
  feeBaseDescription?: string;
  estimatedBaseAmount?: number;
  estimatedFeeAmount?: number;
  description?: string;
}

export interface ContractDeposit {
  required: boolean;
  amount?: number;
  paymentMethod?: DepositPaymentMethod;
  deadline?: string;
  receiveStatus?: 'pending' | 'received' | 'partial';
  refundStatus?: 'none' | 'refunded' | 'partial';
  remark?: string;
}

export interface Contract {
  id: string;
  contractNo: string;
  contractName: string;
  contractType: string;
  paymentType: PaymentType;
  priceType: PriceType;
  isFramework: boolean;
  isSupplementary: boolean;
  mainContractId?: string;
  mainContractName?: string;
  projectId?: string;
  projectName?: string;
  biddingId?: string;
  biddingName?: string;
  handler: string;
  department: string;
  signDate: string;
  effectDate: string;
  startDate: string;
  endDate: string;
  parties: ContractParty[];
  amount: ContractAmount;
  deposit: ContractDeposit;
  contentMode: 'online' | 'file';
  contentText?: string;
  contentFile?: string;
  contentFileName?: string;
  contentWordCount?: number;
  templateId?: string;
  templateName?: string;
  attachments: string[];
  remark?: string;
  status: ContractStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContractFilter {
  keyword?: string;
  paymentType?: PaymentType | 'all';
  contractType?: string;
  priceType?: PriceType | 'all';
  isFramework?: boolean | 'all';
  partyName?: string;
  projectId?: string;
  status?: ContractStatus | 'all';
  signDateStart?: string;
  signDateEnd?: string;
  amountMin?: number;
  amountMax?: number;
}

export type BiddingStatus = 'in_progress' | 'completed';

export type BiddingMethod = '公开招标' | '邀请招标' | '竞争性谈判' | '询价采购' | '单一来源';

export type ProcurementType = '货物' | '工程' | '服务';

export type RefundStatus = 'pending' | 'refunding' | 'refunded';

export type SubmitMethod = '现场递交' | '邮递' | '网络提交';

export type PaymentForm = '现金' | '保函' | '现金+保函';

export type QualificationType = '资质要求' | '业绩要求' | '财务要求' | '其他';

export interface QualificationCondition {
  id: string;
  type: QualificationType;
  description: string;
}

export interface ContractTerm {
  id: string;
  name: string;
  content: string;
}

export interface BiddingDocument {
  id: string;
  documentNo: string;
  documentName: string;
  projectId: string;
  projectName: string;
  biddingMethod: BiddingMethod;
  procurementType: ProcurementType;
  hasDeposit: boolean;
  depositAmount?: number;
  depositDeadline?: string;
  openDate: string;
  deadline: string;
  budgetAmount?: number;
  summary?: string;
  qualifications: QualificationCondition[];
  contractTerms: ContractTerm[];
  attachments: string[];
  biddingStatus: BiddingStatus;
  status: WorkflowStatus;
  winnerId?: string;
  winnerName?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface BiddingClarification {
  id: string;
  documentNo: string;
  documentName: string;
  biddingDocumentId: string;
  biddingDocumentName: string;
  projectId: string;
  projectName: string;
  publishDate: string;
  content: string;
  attachments: string[];
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
}

export interface RegistrationUnit {
  id: string;
  unitId: string;
  unitName: string;
  submitMethod: SubmitMethod;
  submitDate: string;
  paymentForm?: PaymentForm;
  paymentAmount?: number;
  remark?: string;
}

export interface BiddingRegistration {
  id: string;
  registrationNo: string;
  biddingDocumentId: string;
  biddingDocumentName: string;
  projectId: string;
  projectName: string;
  hasDeposit: boolean;
  units: RegistrationUnit[];
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
}

export interface EvaluationResult {
  id: string;
  rank: number;
  unitId: string;
  unitName: string;
  bidAmount: number;
  score?: number;
  isRejected: boolean;
  rejectReason?: string;
  remark?: string;
}

export interface BiddingEvaluation {
  id: string;
  evaluationNo: string;
  biddingDocumentId: string;
  biddingDocumentName: string;
  evaluationDate: string;
  committee?: string;
  results: EvaluationResult[];
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
}

export interface AwardNotice {
  id: string;
  noticeNo: string;
  biddingDocumentId: string;
  biddingDocumentName: string;
  issueDate: string;
  winnerId: string;
  winnerName: string;
  awardAmount: number;
  signDeadline?: string;
  remark?: string;
  attachments: string[];
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
}

export interface GuaranteeNotice {
  id: string;
  noticeNo: string;
  biddingDocumentId: string;
  biddingDocumentName: string;
  issueDate: string;
  unitId: string;
  unitName: string;
  depositAmount: number;
  deadline?: string;
  paymentMethod?: PaymentForm;
  remark?: string;
  attachments: string[];
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
}

export interface RefundRecord {
  id: string;
  amount: number;
  date: string;
  method: '银行转账' | '现金';
  account?: string;
  remark?: string;
  attachments: string[];
}

export interface DepositRefund {
  id: string;
  refundNo: string;
  biddingDocumentId: string;
  biddingDocumentName: string;
  unitId: string;
  unitName: string;
  submittedAmount: number;
  refundedAmount: number;
  refundableAmount: number;
  refundStatus: RefundStatus;
  refunds: RefundRecord[];
  createdBy: string;
  createdAt: string;
}

export interface ContractTemplate {
  id: string;
  templateNo: string;
  name: string;
  contractType: string;
  scopeDescription?: string;
  version: string;
  status: 'enabled' | 'disabled';
  contentMode: 'online' | 'file';
  content?: string;
  contentFile?: string;
  contentFileName?: string;
  contentFileType?: 'word' | 'pdf' | 'txt';
  attachments: string[];
  remark?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== 合同变更管理相关类型 ====================

/**
 * 合同变更单状态
 * - draft: 草稿
 * - pending: 审批中
 * - rejected: 退回草稿
 * - completed: 已完成
 * - terminated: 已终止
 */
export type ContractChangeStatus = 'draft' | 'pending' | 'rejected' | 'completed' | 'terminated';

/**
 * 合同变更单（模式一：标准变更模式）
 */
export interface ContractChange {
  id: string;
  changeNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  projectId?: string;
  projectName?: string;
  priceType: PriceType;
  changeDate: string;
  changeReason: string;
  beforeAmount: number;
  changeAmount: number;
  afterAmount: number;
  changeClause?: string;
  content?: string;
  attachments: string[];
  supplementaryContractId?: string;
  supplementaryContractNo?: string;
  status: ContractChangeStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 合同续签
 */
export interface ContractRenewal {
  id: string;
  renewalNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  renewalDate: string;
  renewalType: 'manual' | 'auto';
  originalEndDate: string;
  renewalPeriod: number;
  renewalUnit: 'month' | 'year';
  newEndDate: string;
  renewalRemark?: string;
  attachments: string[];
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 合同顺延
 */
export interface ContractExtension {
  id: string;
  extensionNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  extensionDate: string;
  extensionReason: string;
  originalEndDate: string;
  extensionDays: number;
  newEndDate: string;
  affectPaymentPlan: boolean;
  paymentPlanRemark?: string;
  attachments: string[];
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 合同状态调整
 */
export interface ContractStatusAdjust {
  id: string;
  adjustNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  adjustDate: string;
  currentStatus: string;
  newStatus: 'normal' | 'suspend' | 'terminate' | 'close';
  adjustReason: string;
  attachments: string[];
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 预算变更
 */
export interface BudgetChange {
  id: string;
  changeNo: string;
  budgetId: string;
  budgetNo: string;
  budgetName: string;
  projectId?: string;
  projectName?: string;
  changeDate: string;
  originalAmount: number;
  changeAmount: number;
  afterAmount: number;
  changeReason: string;
  attachments: string[];
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 补充协议状态
 * - pending_sign: 待签章
 * - signed: 已签章
 */
export type SupplementaryContractStatus = 'pending_sign' | 'signed';

/**
 * 补充协议
 */
export interface SupplementaryContract {
  id: string;
  contractNo: string;
  contractName: string;
  mainContractId: string;
  mainContractNo: string;
  mainContractName: string;
  projectId?: string;
  projectName?: string;
  changeId: string;
  changeNo: string;
  beforeAmount: number;
  changeAmount: number;
  afterAmount: number;
  changeReason: string;
  changeClause?: string;
  content?: string;
  attachments: string[];
  signDate?: string;
  status: SupplementaryContractStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== 收款管理相关类型 ====================

/**
 * 收款状态
 * - pending: 待收款
 * - partial: 部分收款
 * - received: 已收款
 */
export type ReceiptStatus = 'pending' | 'partial' | 'received';

/**
 * 收款计划明细（单期）
 */
export interface ReceiptPlanDetail {
  id: string;
  period: number;
  planAmount: number;
  planDate: string;
  remark?: string;
  receivedAmount: number;
  receiptStatus: ReceiptStatus;
}

/**
 * 收款计划
 */
export interface ReceiptPlan {
  id: string;
  planNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  projectId?: string;
  projectName?: string;
  signAmount: number;
  changedAmount: number;
  totalPlanAmount: number;
  periodCount: number;
  details: ReceiptPlanDetail[];
  remark?: string;
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 开票类型
 */
export type InvoiceType = '增值税专用发票' | '普通发票' | '电子发票' | '其他';

/**
 * 合同开票（应收开票申请）
 */
export interface ContractInvoice {
  id: string;
  invoiceNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  projectId?: string;
  projectName?: string;
  priceType: PriceType;
  signAmount: number;
  changedAmount: number;
  availableAmount: number;
  invoiceDate: string;
  invoiceType: InvoiceType;
  invoiceAmount: number;
  taxRate?: number;
  taxAmount?: number;
  companyName: string;
  taxNo?: string;
  invoiceAddress?: string;
  invoicePhone?: string;
  bankName?: string;
  bankAccount?: string;
  attachments: string[];
  remark?: string;
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 收款方式
 */
export type ReceiptMethod = '银行转账' | '承兑汇票' | '现金' | '其他';

/**
 * 合同收款
 */
export interface ContractReceipt {
  id: string;
  receiptNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  invoiceId?: string;
  invoiceNo?: string;
  planDetailId?: string;
  planPeriod?: number;
  receivedAmount: number;
  receivedDate: string;
  receiptMethod: ReceiptMethod;
  receiptAccount?: string;
  payer?: string;
  attachments: string[];
  remark?: string;
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 付款状态
 */
export type PaymentStatus = 'pending' | 'paying' | 'paid' | 'failed' | 'refunded';

/**
 * 付款计划明细
 */
export interface PaymentPlanDetail {
  id: string;
  period: number;
  milestone?: string;
  planAmount: number;
  planDate: string;
  remark?: string;
  paidAmount: number;
  paymentStatus: PaymentStatus;
}

/**
 * 付款计划
 */
export interface PaymentPlan {
  id: string;
  planNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  projectId?: string;
  projectName?: string;
  signAmount: number;
  changedAmount: number;
  totalPlanAmount: number;
  periodCount: number;
  details: PaymentPlanDetail[];
  remark?: string;
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 收款方明细
 */
export interface PaymentPayee {
  id: string;
  payeeName: string;
  accountName: string;
  bankName: string;
  bankAccount: string;
  payAmount: number;
  remark?: string;
}

/**
 * 合同付款（付款申请）
 */
export interface ContractPayment {
  id: string;
  paymentNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  projectId?: string;
  projectName?: string;
  priceType: PriceType;
  signAmount: number;
  changedAmount: number;
  accumulatedPaid: number;
  applicationDate: string;
  purposeDescription: string;
  planDetailIds?: string[];
  planPeriods?: number[];
  payees: PaymentPayee[];
  totalPayAmount: number;
  paymentStatus: PaymentStatus;
  attachments: string[];
  remark?: string;
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 合同结算
 */
export interface ContractSettlement {
  id: string;
  settlementNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  projectId?: string;
  projectName?: string;
  priceType: PriceType;
  accumulatedPaidAmount: number;
  settlementAmount: number;
  settlementDate: string;
  settlementDescription: string;
  attachments: string[];
  remark?: string;
  status: WorkflowStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 审批记录
 */
export interface ApprovalRecord {
  id: string;
  nodeId: string;
  nodeName: string;
  approver: string;
  approverName: string;
  approveTime: string;
  result: 'approved' | 'rejected' | 'pending';
  opinion?: string;
}

// ==================== 审批流程相关类型 ====================

/**
 * 流程节点状态
 */
export type ProcessNodeStatus = 'pending' | 'current' | 'completed' | 'terminated';

/**
 * 流程节点类型
 */
export type ProcessNodeType = 'start' | 'task' | 'end';

/**
 * 流程节点状态统计
 */
export interface NodeStatusCount {
  unviewed: number;
  viewed: number;
  operated: number;
}

/**
 * 流程节点
 */
export interface ProcessNode {
  id: string;
  name: string;
  nodeType: ProcessNodeType;
  status: ProcessNodeStatus;
  roleName: string;
  assignees?: string[];
  completedAt?: string;
  statusCount?: NodeStatusCount;
}

/**
 * 流程操作记录
 */
export interface ProcessRecord {
  id: string;
  nodeIndex: number;
  nodeName: string;
  operator: string;
  status: 'submitted' | 'viewed' | 'unviewed';
  receiveTime: string;
  operateTime: string;
  duration: string;
}

/**
 * 流转意见
 */
export interface FlowComment {
  id: string;
  nodeName: string;
  author: string;
  department: string;
  avatar?: string;
  content: string;
  timestamp: string;
  receivers: string[];
  actionLink?: string;
  actionNode?: string;
  isMine: boolean;
}

/**
 * 流程数据
 */
export interface ProcessData {
  nodes: ProcessNode[];
  records: ProcessRecord[];
  comments: FlowComment[];
}

// ==================== 合同履约管理相关类型 ====================

/**
 * 履约状态
 * - in_progress: 执行中
 * - completed: 已完成
 * - delayed: 已延期
 */
/**
 * 履约状态
 * - pending: 待设置（合同审批刚通过，里程碑未设置）
 * - in_progress: 执行中
 * - completed: 已完成
 * - delayed: 已延期
 */
export type PerformanceStatus = 'pending' | 'in_progress' | 'completed' | 'delayed';

/**
 * 里程碑节点状态
 * - pending: 未开始
 * - in_progress: 进行中
 * - completed: 已完成
 * - delayed: 已延期
 */
export type MilestoneStatus = 'pending' | 'in_progress' | 'completed' | 'delayed';

/**
 * 里程碑节点明细
 */
export interface Milestone {
  id: string;
  sequence: number;
  name: string;
  planDate: string;
  actualDate?: string;
  weight: number;
  status: MilestoneStatus;
  completionRemark?: string;
}

/**
 * 履约进度跟踪
 */
export interface PerformanceProgress {
  id: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  contractType: string;
  contractAmount: number;
  startDate: string;
  endDate: string;
  progress: number;
  milestoneCompleted: number;
  milestoneTotal: number;
  performanceStatus: PerformanceStatus;
  handler: string;
  milestones: Milestone[];
  createdAt: string;
  updatedAt: string;
}

/**
 * 问题类型
 */
export type IssueType = '质量问题' | '延期问题' | '违约行为' | '其他';

/**
 * 问题严重程度
 */
export type IssueSeverity = '一般' | '较重' | '严重';

/**
 * 问题状态
 */
export type IssueStatus = 'pending' | 'processing' | 'resolved' | 'escalated';

/**
 * 责任方
 */
export type ResponsibilityParty = '我方' | '对方' | '双方' | '不可抗力';

/**
 * 处理结果
 */
export type ProcessResult = '已解决' | '部分解决' | '未解决';

/**
 * 履约问题记录
 */
export interface PerformanceIssue {
  id: string;
  issueNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  issueType: IssueType;
  issueTitle: string;
  issueDate: string;
  severity: IssueSeverity;
  description: string;
  responsibility: ResponsibilityParty;
  estimatedImpact?: number;
  attachments: string[];
  handler?: string;
  deadline?: string;
  solution?: string;
  processResult?: ProcessResult;
  actualDate?: string;
  processRemark?: string;
  status: IssueStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 评价结果
 */
export type EvaluationResult = '优秀' | '良好' | '一般' | '较差';

/**
 * 是否推荐继续合作
 */
export type RecommendCooperation = '是' | '否' | '待观察';

/**
 * 履约评价
 */
export interface PerformanceEvaluation {
  id: string;
  evaluationNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  evaluatedUnit: string;
  evaluationDate: string;
  timelinessScore: number;
  qualityScore: number;
  cooperationScore: number;
  communicationScore: number;
  overallScore: number;
  evaluationResult: EvaluationResult;
  evaluationRemark: string;
  improvementSuggestion?: string;
  recommendCooperation: RecommendCooperation;
  evaluator: string;
  status: WorkflowStatus;
  createdAt: string;
  updatedAt: string;
}

// ==================== 收款管理合同结算相关类型 ====================

/**
 * 未收款处理方式
 * - continue_chase: 继续追收
 * - abandon: 放弃收款
 * - bad_debt: 转为坏账
 * - none: 无未收款
 */
export type UncollectedHandlingType = 'continue_chase' | 'abandon' | 'bad_debt' | 'none';

/**
 * 收款结算状态
 * - draft: 草稿
 * - pending: 审批中
 * - completed: 已完成
 * - terminated: 已终止
 */
export type ReceiptSettlementStatus = 'draft' | 'pending' | 'completed' | 'terminated';

/**
 * 收款合同结算
 */
export interface ReceiptSettlement {
  id: string;
  settlementNo: string;
  contractId: string;
  contractNo: string;
  contractName: string;
  projectId?: string;
  projectName?: string;
  signAmount: number;
  changedAmount: number;
  receivedAmount: number;
  uncollectedAmount: number;
  settlementAmount: number;
  settlementDifference: number;
  settlementDate: string;
  uncollectedHandling: UncollectedHandlingType;
  uncollectedHandlingRemark?: string;
  settlementRemark: string;
  attachments: string[];
  remark?: string;
  status: ReceiptSettlementStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== 履约保证金管理相关类型 ====================

/**
 * 履约保证金收取状态
 * - pending: 待收取
 * - partial: 部分收取
 * - collected: 已收取
 */
export type PerformanceDepositCollectionStatus = 'pending' | 'partial' | 'collected';

/**
 * 履约保证金退还状态
 * - none: 未退还
 * - partial: 部分退还
 * - full: 已全额退还
 */
export type PerformanceDepositRefundStatus = 'none' | 'partial' | 'full';

/**
 * 履约保证金收取方式
 * - cash: 现金
 * - guarantee: 保函
 * - bank_transfer: 银行转账
 */
export type PerformanceDepositCollectionMethod = 'cash' | 'guarantee' | 'bank_transfer';

/**
 * 履约保证金退还方式
 * - bank_transfer: 银行转账
 * - cash: 现金
 * - other: 其他
 */
export type PerformanceDepositRefundMethod = 'bank_transfer' | 'cash' | 'other';

/**
 * 履约保证金收取记录
 */
export interface PerformanceDepositCollection {
  id: string;
  collectionNo: string;                    // 收取编号
  contractId: string;                      // 关联合同ID
  contractNo: string;                      // 关联合同编号
  contractName: string;                    // 关联合同名称
  partyB: string;                          // 签约方（乙方）
  contractDepositAmount: number;           // 合同约定保证金金额
  actualCollectionAmount: number;          // 实际收取金额
  collectionDate: string;                  // 收取日期
  collectionMethod: PerformanceDepositCollectionMethod;      // 收取方式
  collectionAccount?: string;              // 收款账号
  collectionRemark?: string;               // 收取说明
  attachments: string[];                   // 附件
  status: PerformanceDepositCollectionStatus;                // 收取状态
  createdBy: string;                       // 创建人
  createdAt: string;                       // 创建时间
  updatedAt: string;                       // 更新时间
}

/**
 * 履约保证金退还记录
 */
export interface PerformanceDepositRefund {
  id: string;
  refundNo: string;                        // 退还编号
  contractId: string;                      // 关联合同ID
  contractNo: string;                      // 关联合同编号
  contractName: string;                    // 关联合同名称
  projectId?: string;                      // 所属项目ID
  projectName?: string;                    // 所属项目名称
  partyB: string;                          // 签约方（乙方）
  contractDepositAmount: number;           // 履约保证金（合同约定）
  collectedAmount: number;                 // 已收取金额
  refundedAmount: number;                  // 已退金额
  availableRefundAmount: number;           // 可退金额
  currentRefundAmount: number;             // 本次退还金额
  refundDate: string;                      // 退还日期
  refundMethod: PerformanceDepositRefundMethod;              // 退还方式
  refundAccount?: string;                  // 退还账号信息
  refundRemark?: string;                   // 退还说明
  attachments: string[];                   // 附件
  status: PerformanceDepositRefundStatus;                    // 退还状态
  createdBy: string;                       // 创建人
  createdAt: string;                       // 创建时间
  updatedAt: string;                       // 更新时间
}

// ==================== 基础数据管理模块相关类型 ====================

/**
 * 单位状态
 */
export type UnitStatus = 'enabled' | 'disabled';

/**
 * 单位类型
 */
export type UnitType = '供应商' | '客户' | '内部单位' | '其他';

/**
 * 账号类型
 */
export type AccountType = '收款账号' | '付款账号' | '收付款均可';

/**
 * 开票信息
 */
export interface BillingInfo {
  id: string;
  companyName: string;
  taxNo: string;
  invoiceAddress?: string;
  invoicePhone?: string;
  bankName?: string;
  bankAccount?: string;
  isDefault: boolean;
}

/**
 * 收付款账号
 */
export interface BankAccount {
  id: string;
  accountName: string;
  bankName: string;
  bankAccount: string;
  accountType: AccountType;
  isDefault: boolean;
}

/**
 * 合作单位
 */
export interface CooperationUnit {
  id: string;
  unitNo: string;
  unitName: string;
  creditCode?: string;
  unitType: UnitType;
  status: UnitStatus;
  industry?: string;
  contactPerson?: string;
  contactPhone?: string;
  address?: string;
  remark?: string;
  billingInfos: BillingInfo[];
  bankAccounts: BankAccount[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 项目状态
 */
export type ProjectStatus = 'normal' | 'closed';

/**
 * 项目结构
 */
export interface ProjectStructure {
  id: string;
  name: string;
  parentId?: string;
  children?: ProjectStructure[];
  sortOrder: number;
}

/**
 * 项目
 */
export interface Project {
  id: string;
  projectNo: string;
  projectName: string;
  projectStatus: ProjectStatus;
  projectOwnerId: string;
  projectOwnerName: string;
  structureId?: string;
  structureName?: string;
  description?: string;
  images: string[];
  attachments: string[];
  remark?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 预算状态
 */
export type BudgetStatus = 'draft' | 'pending' | 'approved' | 'terminated';

/**
 * 预算使用情况
 */
export interface BudgetUsage {
  usedAmount: number;
  frozenAmount: number;
  remainingAmount: number;
}

/**
 * 预算变更记录
 */
export interface BudgetChangeRecord {
  id: string;
  changeNo: string;
  budgetId: string;
  reason: string;
  originalAmount: number;
  changeAmount: number;
  afterAmount: number;
  status: BudgetStatus;
  changeDate: string;
}

/**
 * 预算
 */
export interface Budget {
  id: string;
  budgetNo: string;
  budgetName: string;
  projectId: string;
  projectName: string;
  budgetAmount: number;
  usage: BudgetUsage;
  feeSubjectId?: string;
  feeSubjectName?: string;
  prepareDate: string;
  attachments: string[];
  remark?: string;
  status: BudgetStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 字典类型
 */
export type DictionaryType = 'flat' | 'tree';

/**
 * 字典状态
 */
export type DictionaryStatus = 'enabled' | 'disabled';

/**
 * 字典分类
 */
export interface DictionaryCategory {
  id: string;
  name: string;
  type: DictionaryType;
  isSystem: boolean;
  description?: string;
  sortOrder: number;
}

/**
 * 字典项
 */
export interface DictionaryItem {
  id: string;
  categoryId: string;
  name: string;
  value?: string;
  parentId?: string;
  isSystem: boolean;
  status: DictionaryStatus;
  sortOrder: number;
  remark?: string;
}

/**
 * 字典分类（含字典项）
 */
export interface DictionaryCategoryWithItems extends DictionaryCategory {
  items: DictionaryItem[];
}
