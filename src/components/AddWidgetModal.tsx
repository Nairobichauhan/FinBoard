"use client";
import { useDashboardStore } from "@/store/dashboardStore";
import WidgetCard from "@/components/WidgetCard";
import { v4 as uuid } from "uuid";


export default function AddWidgetCard() {

    const { widgets, addWidget } = useDashboardStore();

  const addStock = () => {
    addWidget({
      id: uuid(),
      type: "card",
      symbol: "AAPL",
      title: "Hello World",
      price: "$500",
    },
);
};
  return (

    <main>
    <button  onClick={addStock}
      className="
        w-24
        bg-blue-500
         from-blue-500 to-blue-700
        rounded-2xl
        shadow-lg
        flex flex-col items-center justify-center
        text-white
        hover:scale-105 hover:shadow-2xl
        transition-all duration-300
        border border-blue-400
      "
    >
      <span className="text-5xl font-light mb-2">+</span>
      <span className="text-lg font-semibold tracking-wide">
        Add Widget
      </span>
    </button>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {widgets.map(w => (
          <WidgetCard key={w.id} widget={w} />
        ))}
      </div>
      </main>
  );
}
