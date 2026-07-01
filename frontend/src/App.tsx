import { Navigate, Route, Routes } from 'react-router-dom';
import { lazy } from 'react';
import Layout from './components/layout/Layout';
import { ProtectedRoute, PublicRoute } from './routes/ProtectedRoute';

const Login = lazy(() => import('./pages/Login'));
const Home = lazy(() => import('./pages/Home'));
const PersonalCenter = lazy(() => import('./pages/PersonalCenter'));
// 占位页面
const PlaceholderPage = lazy(() => import('./pages/PlaceholderPage'));
// 基础数据管理模块
const CooperationUnit = lazy(() => import('./pages/CooperationUnit'));
const ProjectManagement = lazy(() => import('./pages/ProjectManagement'));
const DictionaryManagement = lazy(() => import('./pages/DictionaryManagement'));
// 合同起草模块
const ContractDraft = lazy(() => import('./pages/ContractDraft'));
const ContractDraftEdit = lazy(() => import('./pages/ContractDraft/Edit'));
const ContractDraftDetail = lazy(() => import('./pages/ContractDraft/Detail'));
const ContractDraftContent = lazy(() => import('./pages/ContractDraft/Content'));
// 合同审批模块
const ContractApproval = lazy(() => import('./pages/ContractApproval'));
const ContractApprovalEdit = lazy(() => import('./pages/ContractApproval/Edit'));
const ContractApprovalDetail = lazy(() => import('./pages/ContractApproval/Detail'));
const ContractTemplate = lazy(() => import('./pages/ContractTemplate'));
// 合同变更管理模块
const ContractChange = lazy(() => import('./pages/ChangeManagement/ContractChange'));
const ContractChangeCreate = lazy(() => import('./pages/ChangeManagement/ContractChange/Create'));
const ContractChangeEdit = lazy(() => import('./pages/ChangeManagement/ContractChange/Edit'));
const ContractChangeDetail = lazy(() => import('./pages/ChangeManagement/ContractChange/Detail'));
const ContractRenewal = lazy(() => import('./pages/ChangeManagement/ContractRenewal'));
const ContractStatusAdjust = lazy(() => import('./pages/ChangeManagement/ContractStatusAdjust'));
// 履约保证金管理模块
const ContractDeposit = lazy(() => import('./pages/ContractDeposit'));
const DepositCollection = lazy(() => import('./pages/ContractDeposit/DepositCollection'));
const DepositRefund = lazy(() => import('./pages/ContractDeposit/DepositRefund'));
// 收款/付款/保证金/预警模块（已有页面）
const ContractReceipt = lazy(() => import('./pages/ContractReceipt'));
const ContractPayment = lazy(() => import('./pages/ContractPayment'));
const ContractWarning = lazy(() => import('./pages/ContractWarning'));
const ContractReport = lazy(() => import('./pages/ContractReport'));
const ContractSystem = lazy(() => import('./pages/ContractSystem'));
// 收款管理模块
const ReceiptPlan = lazy(() => import('./pages/ContractReceipt/ReceiptPlan'));
const ReceiptPlanFormPage = lazy(() => import('./pages/ContractReceipt/ReceiptPlan/FormPage'));
const ReceiptPlanDetailPage = lazy(() => import('./pages/ContractReceipt/ReceiptPlan/DetailPage'));
const ContractInvoice = lazy(() => import('./pages/ContractReceipt/ContractInvoice'));
const ContractInvoiceFormPage = lazy(() => import('./pages/ContractReceipt/ContractInvoice/FormPage'));
const ContractInvoiceDetailPage = lazy(() => import('./pages/ContractReceipt/ContractInvoice/DetailPage'));
const ContractReceiptRecord = lazy(() => import('./pages/ContractReceipt/ContractReceiptRecord'));
const ContractReceiptRecordDetailPage = lazy(() => import('./pages/ContractReceipt/ContractReceiptRecord/DetailPage'));
// 收款管理模块 - 合同结算
const ContractReceiptSettlement = lazy(() => import('./pages/ContractReceipt/ContractReceiptSettlement'));
const ContractReceiptSettlementFormPage = lazy(() => import('./pages/ContractReceipt/ContractReceiptSettlement/FormPage'));
const ContractReceiptSettlementDetailPage = lazy(() => import('./pages/ContractReceipt/ContractReceiptSettlement/DetailPage'));

// 付款管理模块
const PaymentPlan = lazy(() => import('./pages/ContractPayment/PaymentPlan'));
const PaymentPlanFormPage = lazy(() => import('./pages/ContractPayment/PaymentPlan/FormPage'));
const PaymentPlanDetailPage = lazy(() => import('./pages/ContractPayment/PaymentPlan/DetailPage'));
const ContractPaymentModule = lazy(() => import('./pages/ContractPayment/ContractPayment'));
const ContractPaymentFormPage = lazy(() => import('./pages/ContractPayment/ContractPayment/FormPage'));
const ContractPaymentDetailPage = lazy(() => import('./pages/ContractPayment/ContractPayment/DetailPage'));
const ContractSettlement = lazy(() => import('./pages/ContractPayment/ContractSettlement'));
const ContractSettlementFormPage = lazy(() => import('./pages/ContractPayment/ContractSettlement/FormPage'));
const ContractSettlementDetailPage = lazy(() => import('./pages/ContractPayment/ContractSettlement/DetailPage'));

// 招标管理模块
const BiddingDocument = lazy(() => import('./pages/Bidding/BiddingDocument'));
const BiddingDocumentDetailPage = lazy(() => import('./pages/Bidding/BiddingDocument/DetailPage'));
const BiddingClarification = lazy(() => import('./pages/Bidding/BiddingClarification'));
const BiddingClarificationDetailPage = lazy(() => import('./pages/Bidding/BiddingClarification/DetailPage'));
const BiddingRegistration = lazy(() => import('./pages/Bidding/BiddingRegistration'));
const BiddingRegistrationDetailPage = lazy(() => import('./pages/Bidding/BiddingRegistration/DetailPage'));
const BiddingEvaluation = lazy(() => import('./pages/Bidding/BiddingEvaluation'));
const BiddingEvaluationDetailPage = lazy(() => import('./pages/Bidding/BiddingEvaluation/DetailPage'));
const BiddingAwardNotice = lazy(() => import('./pages/Bidding/BiddingAwardNotice'));
const BiddingAwardNoticeDetailPage = lazy(() => import('./pages/Bidding/BiddingAwardNotice/DetailPage'));
const BiddingGuaranteeNotice = lazy(() => import('./pages/Bidding/BiddingGuaranteeNotice'));
const BiddingGuaranteeNoticeDetailPage = lazy(() => import('./pages/Bidding/BiddingGuaranteeNotice/DetailPage'));
const BiddingDepositRefund = lazy(() => import('./pages/Bidding/BiddingDepositRefund'));
const BiddingDepositRefundDetailPage = lazy(() => import('./pages/Bidding/BiddingDepositRefund/DetailPage'));

// 履约进度跟踪模块
const PerformanceProgress = lazy(() => import('./pages/PerformanceProgress'));
const PerformanceProgressDetailPage = lazy(() => import('./pages/PerformanceProgress/DetailPage'));
const PerformanceProgressUpdatePage = lazy(() => import('./pages/PerformanceProgress/UpdatePage'));

// 履约问题记录模块
const PerformanceIssue = lazy(() => import('./pages/PerformanceIssue'));
const PerformanceIssueFormPage = lazy(() => import('./pages/PerformanceIssue/FormPage'));
const PerformanceIssueDetailPage = lazy(() => import('./pages/PerformanceIssue/DetailPage'));

// 履约评价模块
const PerformanceEvaluation = lazy(() => import('./pages/PerformanceEvaluation'));
const PerformanceEvaluationFormPage = lazy(() => import('./pages/PerformanceEvaluation/FormPage'));
const PerformanceEvaluationDetailPage = lazy(() => import('./pages/PerformanceEvaluation/DetailPage'));

let isReloadRedirect = false;
const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
if (navEntries.length > 0 && navEntries[0].type === 'reload') {
  if (window.location.pathname !== '/') {
    isReloadRedirect = true;
    window.location.replace('/');
  }
}

export default function App() {
  if (isReloadRedirect) {
    return null;
  }

  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Home />} />
        <Route path="settings" element={<PersonalCenter />} />

        {/* 基础数据管理模块 */}
        <Route path="contract/basic/cooperation" element={<CooperationUnit />} />
        <Route path="contract/basic/project" element={<ProjectManagement />} />
        <Route path="contract/basic/dictionary" element={<DictionaryManagement />} />

        {/* 招标管理模块 */}
        <Route path="contract/bidding/document" element={<BiddingDocument />} />
        <Route path="contract/bidding/document/detail/:id" element={<BiddingDocumentDetailPage />} />
        <Route path="contract/bidding/clarification" element={<BiddingClarification />} />
        <Route path="contract/bidding/clarification/detail/:id" element={<BiddingClarificationDetailPage />} />
        <Route path="contract/bidding/registration" element={<BiddingRegistration />} />
        <Route path="contract/bidding/registration/detail/:id" element={<BiddingRegistrationDetailPage />} />
        <Route path="contract/bidding/evaluation" element={<BiddingEvaluation />} />
        <Route path="contract/bidding/evaluation/detail/:id" element={<BiddingEvaluationDetailPage />} />
        <Route path="contract/bidding/award-notice" element={<BiddingAwardNotice />} />
        <Route path="contract/bidding/award-notice/detail/:id" element={<BiddingAwardNoticeDetailPage />} />
        <Route path="contract/bidding/guarantee-notice" element={<BiddingGuaranteeNotice />} />
        <Route path="contract/bidding/guarantee-notice/detail/:id" element={<BiddingGuaranteeNoticeDetailPage />} />
        <Route path="contract/bidding/deposit-refund" element={<BiddingDepositRefund />} />
        <Route path="contract/bidding/deposit-refund/detail/:id" element={<BiddingDepositRefundDetailPage />} />

        {/* 合同范本管理 */}
        <Route path="contract/template" element={<ContractTemplate />} />

        {/* 合同起草与审批模块 */}
        <Route path="contract/draft" element={<ContractDraft />} />
        <Route path="contract/draft/edit" element={<ContractDraftEdit />} />
        <Route path="contract/draft/detail/:id" element={<ContractDraftDetail />} />
        <Route path="contract/draft/content/:id" element={<ContractDraftContent />} />
        <Route path="contract/approval" element={<ContractApproval />} />
        <Route path="contract/approval/edit/:id" element={<ContractApprovalEdit />} />
        <Route path="contract/approval/detail/:id" element={<ContractApprovalDetail />} />

        {/* 合同变更管理模块 */}
        <Route path="contract/change" element={<ContractChange />} />
        <Route path="contract/change/create" element={<ContractChangeCreate />} />
        <Route path="contract/change/edit/:id" element={<ContractChangeEdit />} />
        <Route path="contract/change/detail/:id" element={<ContractChangeDetail />} />
        <Route path="contract/renewal" element={<ContractRenewal />} />
        <Route path="contract/status-adjust" element={<ContractStatusAdjust />} />

        {/* 合同履约管理模块 */}
        <Route path="contract/performance/progress" element={<PerformanceProgress />} />
        <Route path="contract/performance/progress/detail/:id" element={<PerformanceProgressDetailPage />} />
        <Route path="contract/performance/progress/update/:id" element={<PerformanceProgressUpdatePage />} />
        <Route path="contract/performance/issues" element={<PerformanceIssue />} />
        <Route path="contract/performance/issues/create" element={<PerformanceIssueFormPage />} />
        <Route path="contract/performance/issues/edit/:id" element={<PerformanceIssueFormPage />} />
        <Route path="contract/performance/issues/detail/:id" element={<PerformanceIssueDetailPage />} />
        <Route path="contract/performance/evaluation" element={<PerformanceEvaluation />} />
        <Route path="contract/performance/evaluation/create" element={<PerformanceEvaluationFormPage />} />
        <Route path="contract/performance/evaluation/edit/:id" element={<PerformanceEvaluationFormPage />} />
        <Route path="contract/performance/evaluation/detail/:id" element={<PerformanceEvaluationDetailPage />} />

        {/* 收款管理模块 */}
        <Route path="contract/receipt" element={<ContractReceipt />} />
        <Route path="contract/receipt/plan" element={<ReceiptPlan />} />
        <Route path="contract/receipt/plan/create" element={<ReceiptPlanFormPage />} />
        <Route path="contract/receipt/plan/edit/:id" element={<ReceiptPlanFormPage />} />
        <Route path="contract/receipt/plan/detail/:id" element={<ReceiptPlanDetailPage />} />
        <Route path="contract/receipt/invoice" element={<ContractInvoice />} />
        <Route path="contract/receipt/invoice/create" element={<ContractInvoiceFormPage />} />
        <Route path="contract/receipt/invoice/edit/:id" element={<ContractInvoiceFormPage />} />
        <Route path="contract/receipt/invoice/detail/:id" element={<ContractInvoiceDetailPage />} />
        <Route path="contract/receipt/collection" element={<ContractReceiptRecord />} />
        <Route path="contract/receipt/collection/detail/:id" element={<ContractReceiptRecordDetailPage />} />
        {/* 收款管理模块 - 合同结算 */}
        <Route path="contract/receipt/settlement" element={<ContractReceiptSettlement />} />
        <Route path="contract/receipt/settlement/create" element={<ContractReceiptSettlementFormPage />} />
        <Route path="contract/receipt/settlement/edit/:id" element={<ContractReceiptSettlementFormPage />} />
        <Route path="contract/receipt/settlement/detail/:id" element={<ContractReceiptSettlementDetailPage />} />

        {/* 付款管理模块 */}
        <Route path="contract/payment" element={<ContractPayment />} />
        <Route path="contract/payment/plan" element={<PaymentPlan />} />
        <Route path="contract/payment/plan/create" element={<PaymentPlanFormPage />} />
        <Route path="contract/payment/plan/edit/:id" element={<PaymentPlanFormPage />} />
        <Route path="contract/payment/plan/detail/:id" element={<PaymentPlanDetailPage />} />
        <Route path="contract/payment/payment" element={<ContractPaymentModule />} />
        <Route path="contract/payment/payment/create" element={<ContractPaymentFormPage />} />
        <Route path="contract/payment/payment/edit/:id" element={<ContractPaymentFormPage />} />
        <Route path="contract/payment/payment/detail/:id" element={<ContractPaymentDetailPage />} />
        <Route path="contract/payment/settlement" element={<ContractSettlement />} />
        <Route path="contract/payment/settlement/create" element={<ContractSettlementFormPage />} />
        <Route path="contract/payment/settlement/edit/:id" element={<ContractSettlementFormPage />} />
        <Route path="contract/payment/settlement/detail/:id" element={<ContractSettlementDetailPage />} />

        {/* 履约保证金管理模块 */}
        <Route path="contract/deposit" element={<ContractDeposit />} />
        <Route path="contract/deposit/collection" element={<DepositCollection />} />
        <Route path="contract/deposit/refund" element={<DepositRefund />} />

        {/* 预警与消息通知模块 */}
        <Route path="contract/warning/rules" element={<PlaceholderPage title="预警规则配置" />} />
        <Route path="contract/warning/notifications" element={<PlaceholderPage title="消息通知中心" />} />
        <Route path="contract/warning/dashboard" element={<PlaceholderPage title="首页预警看板" />} />

        {/* 统计报表 */}
        <Route path="contract/report" element={<ContractReport />} />

        {/* 系统管理与配置 */}
        <Route path="contract/system" element={<ContractSystem />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
