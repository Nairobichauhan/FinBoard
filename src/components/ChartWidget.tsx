"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { useEffect, useState } from "react";
import { getStockHistory } from "@/services/stockApi";

interface ChartWidgetProps {
  symbol: string;
}


export default function ChartWidget({ symbol } :ChartWidgetProps) {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    getStockHistory(symbol).then(res => {
      const formatted = Object.entries(res)
        .slice(0, 10)
        .map(([date, val]: any) => ({
          date,
          price: Number(val["4. close"]),
        }));
      setData(formatted.reverse());
    });
  }, [symbol]);

  return (
    <LineChart width={250} height={150} data={data}>
      <XAxis dataKey="date" hide />
      <YAxis />
      <Tooltip />
      <Line dataKey="price" />
    </LineChart>
  );
}
