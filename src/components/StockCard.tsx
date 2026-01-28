"use client";
import { useEffect, useState } from "react";
import { getStockPrice } from "@/services/stockApi";

interface StockCardProps {
  symbol: string;
}

export default function StockCard({ symbol }:StockCardProps) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    getStockPrice(symbol).then(setData);
  }, [symbol]);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <p className="text-lg font-bold">{symbol}</p>
      <p>Price: ${data["05. price"]}</p>
      <p>Change: {data["10. change percent"]}</p>
    </div>
  );
}
