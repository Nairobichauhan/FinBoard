import axios from "axios";

const API_KEY = process.env.NEXT_PUBLIC_ALPHA_KEY;

export const getStockPrice = async (symbol: string) => {
  const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`;
  const res = await axios.get(url);
  return res.data["Global Quote"];
};

export const getStockHistory = async (symbol: string) => {
  const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${API_KEY}`;
  const res = await axios.get(url);
  return res.data["Time Series (Daily)"];
};
