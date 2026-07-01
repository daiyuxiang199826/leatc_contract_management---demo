import { create } from 'zustand';
import type { ContractPayment, PaymentStatus } from '../types';
import {
  getContractPaymentList,
  getContractPaymentById,
  createContractPayment,
  updateContractPayment,
  deleteContractPayment,
  submitContractPayment,
  approveContractPayment,
} from '../api/contractPayment';
import { usePaymentPlanStore } from './paymentPlanStore';

// 计算付款状态
const calculatePaymentStatus = (paidAmount: number, planAmount: number): PaymentStatus => {
  if (paidAmount === 0) return 'pending';
  if (paidAmount < planAmount) return 'paying';
  return 'paid';
};

interface ContractPaymentStore {
  payments: ContractPayment[];
  currentPayment: ContractPayment | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchPayments: () => Promise<void>;
  fetchPaymentById: (id: string) => Promise<void>;
  addPayment: (data: Partial<ContractPayment>) => Promise<ContractPayment>;
  editPayment: (id: string, data: Partial<ContractPayment>) => Promise<void>;
  removePayment: (id: string) => Promise<void>;
  submitPayment: (id: string) => Promise<void>;
  approvePayment: (id: string) => Promise<void>;
  setCurrentPayment: (payment: ContractPayment | null) => void;
}

export const useContractPaymentStore = create<ContractPaymentStore>((set) => ({
  payments: [],
  currentPayment: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchPayments: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getContractPaymentList();
      set({ payments: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchPaymentById: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getContractPaymentById(id);
      set({ currentPayment: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  addPayment: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createContractPayment(data);
      set((state) => ({ payments: [response.data, ...state.payments], mutationLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  editPayment: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateContractPayment(id, data);
      set((state) => ({
        payments: state.payments.map((p) => (p.id === id ? response.data : p)),
        currentPayment: state.currentPayment?.id === id ? response.data : state.currentPayment,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', mutationLoading: false });
      throw error;
    }
  },

  removePayment: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteContractPayment(id);
      set((state) => ({
        payments: state.payments.filter((p) => p.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
    }
  },

  submitPayment: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await submitContractPayment(id);
      set((state) => ({
        payments: state.payments.map((p) => (p.id === id ? response.data : p)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', mutationLoading: false });
      throw error;
    }
  },

  approvePayment: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await approveContractPayment(id);
      const payment = response.data;
      
      // 更新付款列表
      set((state) => ({
        payments: state.payments.map((p) => (p.id === id ? payment : p)),
        mutationLoading: false,
      }));
      
      // 如果关联了付款计划明细，自动更新付款计划明细的实付金额和付款状态
      if (payment.planDetailIds && payment.planDetailIds.length > 0 && payment.totalPayAmount) {
        const planStore = usePaymentPlanStore.getState();
        const planId = planStore.paymentPlans.find(p => 
          p.details.some(d => payment.planDetailIds!.includes(d.id))
        )?.id;
        
        if (planId) {
          // 更新付款计划明细
          planStore.paymentPlans.forEach(plan => {
            if (plan.id === planId) {
              const updatedDetails = plan.details.map(detail => {
                if (payment.planDetailIds!.includes(detail.id)) {
                  // 累加实付金额
                  const newPaidAmount = detail.paidAmount + payment.totalPayAmount;
                  // 计算新的付款状态
                  const newStatus = calculatePaymentStatus(newPaidAmount, detail.planAmount);
                  return {
                    ...detail,
                    paidAmount: newPaidAmount,
                    paymentStatus: newStatus,
                  };
                }
                return detail;
              });
              
              // 更新 paymentPlanStore
              usePaymentPlanStore.setState(state => ({
                paymentPlans: state.paymentPlans.map(p => 
                  p.id === planId 
                    ? { ...p, details: updatedDetails }
                    : p
                ),
                currentPlan: state.currentPlan?.id === planId 
                  ? { ...state.currentPlan, details: updatedDetails }
                  : state.currentPlan,
              }));
            }
          });
        }
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '审批失败', mutationLoading: false });
      throw error;
    }
  },

  setCurrentPayment: (payment) => {
    set({ currentPayment: payment });
  },
}));
