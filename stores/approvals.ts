// stores/approvals.ts
import { defineStore } from "pinia";

export type ApprovalStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface ApprovalItem {
  id: number;
  name: string;
  status: ApprovalStatus;
  type: string;
}

export const useApprovalsStore = defineStore("approvals", {
  state: () => ({
    items: [] as ApprovalItem[],
    selectedIds: [] as number[],
    search: "",
    statusFilter: "ALL" as "ALL" | ApprovalStatus,
    initialized: false,
  }),

  getters: {
    filteredItems(state): ApprovalItem[] {
      return state.items.filter((item) => {
        const matchSearch = item.name
          .toLowerCase()
          .includes(state.search.toLowerCase());
        const matchStatus =
          state.statusFilter === "ALL" || item.status === state.statusFilter;
        return matchSearch && matchStatus;
      });
    },

    allSelectedOnFilter(state): boolean {
      return (
        this.filteredItems.length > 0 &&
        this.filteredItems.every((item) => state.selectedIds.includes(item.id))
      );
    },

    pendingCount(state): number {
      return state.items.filter((i) => i.status === "PENDING").length;
    },

    hasSelection(state): boolean {
      return state.selectedIds.length > 0;
    },
  },

  actions: {
    init() {
      if (this.initialized) return;
      this.items = [
        { id: 1, name: "Pedido 1", status: "PENDING", type: "Financeiro" },
        { id: 2, name: "Pedido 2", status: "APPROVED", type: "RH" },
        { id: 3, name: "Pedido 3", status: "REJECTED", type: "TI" },
      ];
      this.initialized = true;
    },

    isSelected(id: number): boolean {
      return this.selectedIds.includes(id);
    },

    toggleSelect(id: number) {
      if (this.isSelected(id)) {
        this.selectedIds = this.selectedIds.filter((x) => x !== id);
      } else {
        this.selectedIds.push(id);
      }
    },

    selectAllOnFilter() {
      if (this.allSelectedOnFilter) {
        this.selectedIds = this.selectedIds.filter(
          (id) => !this.filteredItems.some((item) => item.id === id)
        );
      } else {
        const toAdd = this.filteredItems
          .map((item) => item.id)
          .filter((id) => !this.selectedIds.includes(id));
        this.selectedIds.push(...toAdd);
      }
    },

    approveSelected() {
      this.items = this.items.map((item) =>
        this.selectedIds.includes(item.id)
          ? { ...item, status: "APPROVED" }
          : item
      );
      this.selectedIds = [];
    },

    approveOne(id: number) {
      const item = this.items.find((i) => i.id === id);
      if (item) item.status = "APPROVED";
    },

    setSearch(search: string) {
      this.search = search;
    },

    setStatusFilter(status: ApprovalStatus | "ALL") {
      this.statusFilter = status;
    },

    toggleSelectAllOnFilter() {
      const filteredIds = this.filteredItems.map((i) => i.id);
      if (this.allSelectedOnFilter) {
        this.selectedIds = this.selectedIds.filter(
          (id) => !filteredIds.includes(id)
        );
      } else {
        this.selectedIds = Array.from(
          new Set([...this.selectedIds, ...filteredIds])
        );
      }
    },
    approveById(id: number) {
      const item = this.items.find((i) => i.id === id);
      if (item) item.status = "APPROVED";
    },
  },
});
