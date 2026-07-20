export type PaymentProvider = "stripe" | "qpay" | "manual";

export type OrderStatus = "draft" | "pending" | "paid" | "failed" | "refunded";

export type EntitlementType = "single_pdf_download" | "premium_template";

export type Order = {
  id: string;
  userId: string;
  cvId: string;
  status: OrderStatus;
  amount: number;
  currency: "MNT" | "USD";
  provider: PaymentProvider;
  providerPaymentId?: string;
  createdAt: string;
  paidAt?: string;
};

export type Entitlement = {
  id: string;
  userId: string;
  cvId: string;
  type: EntitlementType;
  expiresAt?: string;
  createdAt: string;
};
