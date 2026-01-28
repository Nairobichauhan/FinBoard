import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Widget } from "@/types/widget";

interface DashboardState {
  widgets: Widget[];
  addWidget: (w: Widget) => void;
  removeWidget: (id: string) => void;
}

export const useDashboardStore = create(
  persist<DashboardState>(
    (set) => ({
      widgets: [],
      addWidget: (w) =>
        set((s) => ({ widgets: [...s.widgets, w] })),
      removeWidget: (id) =>
        set((s) => ({
          widgets: s.widgets.filter(w => w.id !== id)
        })),
    }),
    { name: "finance-dashboard" }
  )
);
