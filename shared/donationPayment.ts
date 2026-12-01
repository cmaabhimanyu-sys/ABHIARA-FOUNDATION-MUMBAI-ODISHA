/**
 * Owner-approved public payment reference, independent of the live CMS/database.
 * These are public donation receiving details, not private banking credentials.
 * Replace the media URL only with the verified Vercel Blob original; do not crop
 * or re-encode the image.
 */
export const DONATION_PAYMENT = Object.freeze({
  payeeName: "ABHIARA FOUNDATION",
  upiId: "vyapar.177870095555@hdfcbank",
  qrImageUrl:
    "https://cxjy0gqflcaufkda.public.blob.vercel-storage.com/abhiara-images/general/abhiara-hdfc-donation-qr-2026-12-01.jpeg",
  qrImageWidth: 800,
  qrImageHeight: 1280,
  qrImageSha256:
    "651cc437175c137deece396bd4178bd12f472671e971e4752005ea8024c8ddbb",
  approvedOn: "2026-12-01",
  contactEmail: "info@abhiarafoundation.org",
} as const);

/** Opens an editable email draft only; it neither pays nor records a donation. */
export function buildDonationReferenceMailto(causeLabel: string): string {
  const subject = "Donation transaction reference and chosen cause";
  const body = [
    "Hello Abhiara Foundation,",
    "",
    "Please review my QR / UPI donation and record the following details:",
    `Chosen cause: ${causeLabel}`,
    "Donor name: ",
    "Amount (INR): ",
    "Payment date: ",
    "UTR / transaction reference: ",
    "",
    "I understand that selecting a cause on the website alone does not tag or earmark the QR / UPI donation.",
    "Please match this transaction reference and chosen cause to your bank records. Acknowledgement is subject to manual bank credit review.",
    "",
    "Please do not include a UPI PIN, OTP, card details or identity documents.",
  ].join("\n");

  return `mailto:${DONATION_PAYMENT.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
