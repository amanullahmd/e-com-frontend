export type OrderStatus =
  | "PENDING" | "CONFIRMED" | "PROCESSING" | "READY_FOR_SHIPMENT"
  | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURNED";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export interface AddressDto {
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface OrderItemResponse {
  id: string;
  productId: string;
  supplierCompanyId: string;
  sku: string;
  title: string;
  quantity: number;
  unitAmount: number;
  lineAmount: number;
}

export interface OrderResponse {
  id: string;
  orderNumber: string;
  customerId: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  totalAmount: number;
  currency: string;
  shippingAddress: AddressDto;
  notes?: string;
  items: OrderItemResponse[];
  createdAt: string;
}

export interface PlaceOrderRequest {
  shippingAddress: AddressDto;
  notes?: string;
}

export interface UpdateStatusRequest { status: OrderStatus; }
