export interface Product {
  id: number;
  name: string;
  category?: string;
  quantity: number;
  price: number;
  description?: string;
  [key: string]: any; // Allow for other fields from OCR output
}
