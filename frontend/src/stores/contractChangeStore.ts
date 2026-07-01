import { create } from 'zustand';
import type { ContractChange, ContractChangeStatus, SupplementaryContract } from '../types';
import {
  getContractChangeList,
  getContractChangeById,
  createContractChange,
  updateContractChange,
  deleteContractChange,
  submitContractChange,
  approveContractChange,
  rejectContractChange,
  withdrawContractChange,
} from '../api/contractChange';
import { createSupplementaryContract } from '../api/supplementaryContract';

interface ContractChangeStore {
  contractChanges: ContractChange[];
  currentChange: ContractChange | null;
  listLoading: boolean;
  mutationLoading: boolean;
  error: string | null;
  fetchContractChanges: () => Promise<void>;
  fetchContractChangeById: (id: string) => Promise<void>;
  addContractChange: (data: Partial<ContractChange>) => Promise<ContractChange>;
  editContractChange: (id: string, data: Partial<ContractChange>) => Promise<void>;
  removeContractChange: (id: string) => Promise<void>;
  submitChange: (id: string) => Promise<void>;
  approveChange: (id: string) => Promise<void>;
  rejectChange: (id: string) => Promise<void>;
  withdrawChange: (id: string) => Promise<void>;
  setCurrentChange: (change: ContractChange | null) => void;
  updateChangeStatus: (id: string, status: ContractChangeStatus) => void;
}

export const useContractChangeStore = create<ContractChangeStore>((set) => ({
  contractChanges: [],
  currentChange: null,
  listLoading: false,
  mutationLoading: false,
  error: null,

  fetchContractChanges: async () => {
    set({ listLoading: true, error: null });
    try {
      const response = await getContractChangeList();
      set({ contractChanges: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取列表失败', listLoading: false });
    }
  },

  fetchContractChangeById: async (id) => {
    set({ listLoading: true, error: null });
    try {
      const response = await getContractChangeById(id);
      set({ currentChange: response.data, listLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '获取详情失败', listLoading: false });
    }
  },

  addContractChange: async (data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await createContractChange(data);
      set((state) => ({ contractChanges: [response.data, ...state.contractChanges], mutationLoading: false }));
      return response.data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '创建失败', mutationLoading: false });
      throw error;
    }
  },

  editContractChange: async (id, data) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await updateContractChange(id, data);
      set((state) => ({
        contractChanges: state.contractChanges.map((c) => (c.id === id ? response.data : c)),
        currentChange: state.currentChange?.id === id ? response.data : state.currentChange,
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '更新失败', mutationLoading: false });
      throw error;
    }
  },

  removeContractChange: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      await deleteContractChange(id);
      set((state) => ({
        contractChanges: state.contractChanges.filter((c) => c.id !== id),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '删除失败', mutationLoading: false });
    }
  },

  submitChange: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await submitContractChange(id);
      set((state) => ({
        contractChanges: state.contractChanges.map((c) => (c.id === id ? response.data : c)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '提交失败', mutationLoading: false });
      throw error;
    }
  },

  approveChange: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await approveContractChange(id);
      const changeData = response.data;

      // 审批通过后自动生成补充协议
      if (changeData.status === 'completed' && !changeData.supplementaryContractId) {
        try {
          // 生成补充协议名称：主合同名称 + "补充协议" + 序号
          const supplementaryName = `${changeData.contractName}补充协议`;

          const supplementaryData: Partial<SupplementaryContract> = {
            mainContractId: changeData.contractId,
            mainContractNo: changeData.contractNo,
            mainContractName: changeData.contractName,
            projectId: changeData.projectId,
            projectName: changeData.projectName,
            changeId: changeData.id,
            changeNo: changeData.changeNo,
            beforeAmount: changeData.beforeAmount,
            changeAmount: changeData.changeAmount,
            afterAmount: changeData.afterAmount,
            changeReason: changeData.changeReason,
            changeClause: changeData.changeClause,
            content: changeData.content,
            attachments: changeData.attachments,
            contractName: supplementaryName,
            status: 'pending_sign',
            createdBy: changeData.createdBy,
          };

          const supplementaryResponse = await createSupplementaryContract(supplementaryData);
          const supplementary = supplementaryResponse.data;

          // 更新变更单的补充协议关联字段
          changeData.supplementaryContractId = supplementary.id;
          changeData.supplementaryContractNo = supplementary.contractNo;
        } catch (error) {
          console.error('生成补充协议失败:', error);
          // 补充协议生成失败不影响审批流程，仅记录错误
        }
      }

      set((state) => ({
        contractChanges: state.contractChanges.map((c) => (c.id === id ? changeData : c)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '审批失败', mutationLoading: false });
      throw error;
    }
  },

  rejectChange: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await rejectContractChange(id);
      set((state) => ({
        contractChanges: state.contractChanges.map((c) => (c.id === id ? response.data : c)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '退回失败', mutationLoading: false });
      throw error;
    }
  },

  withdrawChange: async (id) => {
    set({ mutationLoading: true, error: null });
    try {
      const response = await withdrawContractChange(id);
      set((state) => ({
        contractChanges: state.contractChanges.map((c) => (c.id === id ? response.data : c)),
        mutationLoading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : '撤回失败', mutationLoading: false });
      throw error;
    }
  },

  setCurrentChange: (change) => {
    set({ currentChange: change });
  },

  updateChangeStatus: (id, status) => {
    set((state) => ({
      contractChanges: state.contractChanges.map((c) =>
        c.id === id ? { ...c, status } : c
      ),
    }));
  },
}));
