export type WidgetType = "card" | "chart";

export interface Widget {
  id: string;
  type: WidgetType;
  symbol: string;
  title: string;
  price:string;
}
