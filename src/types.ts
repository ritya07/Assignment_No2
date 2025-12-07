export type Product = { id:number; [key:string]: any }

export interface BillItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface BillDetails {
  date: string | null;
  totalAmount: number | null;
  items: BillItem[];
}
