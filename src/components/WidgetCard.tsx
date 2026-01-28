"use client";

import StockCard from "./StockCard";
import ChartWidget from "./ChartWidget";
import { useDashboardStore } from "@/store/dashboardStore";
import { Widget } from "@/types/widget"; // ✅ IMPORT THIS

interface WidgetCardProps {
  widget: Widget;
}

export default function WidgetCard({ widget }: WidgetCardProps) {
  const removeWidget = useDashboardStore((s) => s.removeWidget);

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <div className="flex justify-between">
        <h3>{widget.title}</h3>
        <h3>{widget.price}</h3>
        <button onClick={() => removeWidget(widget.id)}>❌</button>
      </div>

      {/* {widget.type === "card" && <StockCard symbol={widget.symbol} />}
      {widget.type === "chart" && <ChartWidget symbol={widget.symbol} />} */}
    </div>
  );
}
