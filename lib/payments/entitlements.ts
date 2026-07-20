import type { Entitlement, Order } from "@/types/payment";

export function canDownloadPdf(order: Order | undefined): boolean {
  return order?.status === "paid";
}

export function createPdfEntitlement(order: Order): Entitlement {
  if (order.status !== "paid") {
    throw new Error("Cannot create entitlement before payment is confirmed.");
  }

  return {
    id: `ent_${order.id}`,
    userId: order.userId,
    cvId: order.cvId,
    type: "single_pdf_download",
    createdAt: new Date().toISOString(),
  };
}
