export interface CartItem {
  id?: string;
  productId: string;
  title?: string;
  sku?: string;
  quantity: number;
  unitAmount: number;
  lineAmount: number;
}

export interface CartResponse {
  id: string;
  customerId: string;
  currency: string;
  items: CartItem[];
  subtotal: number;
}

export interface AddItemRequest { productId: string; quantity: number; }
export interface UpdateItemRequest { quantity: number; }
