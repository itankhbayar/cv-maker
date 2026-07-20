import type { CvRecord } from "@/types/cv";
import type { Order } from "@/types/payment";
import { canDownloadPdf } from "@/lib/payments/entitlements";

export type PdfExportReadiness = {
  ready: boolean;
  reasons: string[];
};

export function getPdfExportReadiness(
  cv: CvRecord,
  order: Order | undefined,
): PdfExportReadiness {
  const reasons: string[] = [];

  if (!cv.data.personal.fullName) {
    reasons.push("Full name is required before export.");
  }

  if (!cv.data.personal.email && !cv.data.personal.phone) {
    reasons.push("At least one contact method is required before export.");
  }

  if (!canDownloadPdf(order)) {
    reasons.push("A confirmed payment is required before PDF download.");
  }

  return {
    ready: reasons.length === 0,
    reasons,
  };
}
