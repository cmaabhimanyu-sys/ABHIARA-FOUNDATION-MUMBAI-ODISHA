import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  buildDonationReferenceMailto,
  DONATION_PAYMENT,
} from "../../../shared/donationPayment";

const donate = readFileSync("client/src/pages/Donate.tsx", "utf8");
const app = readFileSync("client/src/App.tsx", "utf8");
const metadata = readFileSync("shared/donationPayment.ts", "utf8");
const qrImage = donate.match(
  /<img\s+src=\{DONATION_PAYMENT\.qrImageUrl\}[\s\S]*?\/>/
)?.[0];

function emailDraft(cause: string) {
  const mailto = new URL(buildDonationReferenceMailto(cause));
  return {
    mailto,
    subject: mailto.searchParams.get("subject") ?? "",
    body: mailto.searchParams.get("body") ?? "",
  };
}

describe("QR and UPI-only donations", () => {
  it("pins the owner-approved public payment identity and original image metadata", () => {
    expect(DONATION_PAYMENT.payeeName).toBe("ABHIARA FOUNDATION");
    expect(DONATION_PAYMENT.upiId).toBe("vyapar.177870095555@hdfcbank");
    expect(DONATION_PAYMENT.qrImageSha256).toBe(
      "651cc437175c137deece396bd4178bd12f472671e971e4752005ea8024c8ddbb"
    );
    expect(DONATION_PAYMENT.approvedOn).toBe("2026-12-01");
    expect(DONATION_PAYMENT.qrImageWidth).toBe(800);
    expect(DONATION_PAYMENT.qrImageHeight).toBe(1280);
    expect(DONATION_PAYMENT.contactEmail).toBe("info@abhiarafoundation.org");
    expect(Object.isFrozen(DONATION_PAYMENT)).toBe(true);
  });

  it("requires the verified Blob original and never accepts a temporary QR placeholder", () => {
    // This intentionally fails until the uploading agent supplies the verified
    // original URL. Do not bypass this assertion while the upload is pending.
    expect(DONATION_PAYMENT.qrImageUrl).toMatch(/^https:\/\//);
    const media = new URL(DONATION_PAYMENT.qrImageUrl);
    expect(media.protocol).toBe("https:");
    expect(media.hostname).toMatch(/\.public\.blob\.vercel-storage\.com$/);
    expect(media.username).toBe("");
    expect(media.password).toBe("");
  });

  it("exposes no direct bank-transfer metadata or alternative panel", () => {
    expect(DONATION_PAYMENT).not.toHaveProperty("bankAccount");
    expect(metadata).not.toMatch(
      /bankAccount|accountNumber|accountType|ifsc|branch:/i
    );
    expect(donate).not.toMatch(
      /bank-transfer-heading|bankAccount|direct bank transfer|bank account details|account number|\bIFSC\b|bank details|QR\/bank transfer|ବ୍ୟାଙ୍କ ଟ୍ରାନ୍ସଫର|ବ୍ୟାଙ୍କ ଖାତା ବିବରଣୀ/i
    );
    expect(metadata).not.toMatch(/bank transfer/i);
    expect(donate).toContain("Official donation QR and UPI ID");
    expect(donate).toContain("Use only the official QR or UPI ID shown here");
    expect(donate).toContain("lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)]");
  });

  it("uses centralized public metadata without a runtime payment or CMS dependency", () => {
    expect(donate).toContain('from "@shared/donationPayment"');
    for (const field of ["payeeName", "upiId", "qrImageUrl"]) {
      expect(donate).toContain(`DONATION_PAYMENT.${field}`);
    }
    expect(donate).not.toContain(DONATION_PAYMENT.upiId);
    expect(donate).not.toMatch(
      /trpc|useQuery|useMutation|fetch\(|axios|import\.meta\.env/
    );
    expect(metadata).not.toMatch(/process\.env|SECRET|TOKEN|PASSWORD/);
  });

  it("keeps the full original QR near the top, contained within a white frame", () => {
    expect(donate).toContain('id="donation-qr"');
    expect(donate.indexOf('id="donation-qr"')).toBeLessThan(
      donate.indexOf('id="cause-heading"')
    );
    expect(donate).toContain("max-w-[400px]");
    expect(donate).toContain("max-w-[440px]");
    expect(donate).toContain("border-8 border-white");
    expect(qrImage).toBeDefined();
    expect(qrImage).toContain("width={DONATION_PAYMENT.qrImageWidth}");
    expect(qrImage).toContain("height={DONATION_PAYMENT.qrImageHeight}");
    expect(qrImage).toContain("h-auto w-full object-contain");
    expect(qrImage).toContain('loading="eager"');
    expect(qrImage).not.toMatch(
      /object-cover|aspect-square|overflow-hidden|transform|crop/
    );
    expect(donate).toMatch(
      /href=\{DONATION_PAYMENT\.qrImageUrl\}\s+target="_blank"\s+rel="noopener noreferrer"/
    );
    expect(donate).toContain("Open / save QR");
    expect(donate).toContain("scan-from-gallery");
    expect(donate).toContain("another device");
    expect(donate).not.toMatch(/\bdownload(?:=|\s|>)/);
  });

  it("keeps checkout, amount, donor and account forms absent", () => {
    expect(donate).not.toMatch(
      /Razorpay|createOrder|verifyPayment|Confetti|canvas-confetti|<form\b|<input\b|PRESET_AMOUNTS|handleSubmit|\.mutate\(/i
    );
    expect(donate).not.toContain("donate-upi-qr");
    expect(donate).toContain("There is no online checkout on this page.");
    expect(donate).not.toMatch(
      /payment successful|payment.*was successful|setSubmitted|toast\.success|key="success"|has been recorded/i
    );
  });

  it("retains both donation routes, six causes and cause query selection", () => {
    expect(app).toContain('<Route path="/donate" component={Donate} />');
    expect(app).toContain(
      '<Route path="/donate-for-education" component={Donate} />'
    );
    expect(donate).toContain(
      'window.location.pathname === "/donate-for-education"'
    );
    expect(donate).toContain(
      'new URLSearchParams(window.location.search).get("cause")'
    );
    for (const cause of [
      "general",
      "shiksha_sathi",
      "elderly_care",
      "medical_emergency",
      "disaster_relief",
      "animal_welfare",
    ]) {
      expect(donate).toContain(`id: "${cause}"`);
    }
    expect(
      donate.match(
        /id: "(?:general|shiksha_sathi|elderly_care|medical_emergency|disaster_relief|animal_welfare)"/g
      )
    ).toHaveLength(6);
    expect(donate).toContain("aria-pressed={cause === item.id}");
    expect(donate).toContain(
      "buildDonationReferenceMailto(selectedCause.label)"
    );
  });

  it("does not automatically earmark a QR / UPI donation or default restricted donations to General Fund", () => {
    expect(donate).toContain(
      "Selecting a cause here alone does not tag or earmark the QR / UPI donation."
    );
    expect(donate).toContain(
      "This optional selection only fills your email draft."
    );
    expect(donate).toContain(
      "Email your transaction reference and chosen cause"
    );
    expect(donate).toContain(
      "Include your chosen cause when sending your reference, so we can record any restriction correctly."
    );
    expect(donate).not.toContain(
      "Otherwise it is recorded as a General Fund donation."
    );
    expect(donate).not.toContain(
      "ନହେଲେ ଏହା ସାଧାରଣ ପାଣ୍ଠିର ଦାନ ଭାବେ ରେକର୍ଡ ହେବ।"
    );
    expect(donate).toContain(
      "A cause-specific donation is used only for verified needs and programme costs within that selected cause."
    );
    expect(donate).toContain(
      "Your General Fund donation may be used across any approved Abhiara programme"
    );
    expect(donate).toContain("It will not be moved to another cause.");
    expect(donate).toContain("Education donations stay with education.");
  });

  it("opens an editable email with the selected cause and blank transaction details", () => {
    const { mailto, subject, body } = emailDraft("Abhiara Shiksha Sathi");
    expect(mailto.protocol).toBe("mailto:");
    expect(mailto.pathname).toBe("info@abhiarafoundation.org");
    expect(subject).toBe("Donation transaction reference and chosen cause");
    expect(body).toContain("Chosen cause: Abhiara Shiksha Sathi");
    expect(body).toContain("Please review my QR / UPI donation");
    expect(body).not.toMatch(/bank transfer/i);
    for (const label of [
      "Donor name",
      "Amount (INR)",
      "Payment date",
      "UTR / transaction reference",
    ]) {
      expect(body.split("\n")).toContain(`${label}: `);
    }
    expect(body).toContain(
      "alone does not tag or earmark the QR / UPI donation"
    );
    expect(body).toContain(
      "Acknowledgement is subject to manual bank credit review."
    );
    expect(body).toContain("Please do not include a UPI PIN, OTP");
    expect(donate).toContain("Opens your email app, not a payment window.");
  });

  it("encodes cause text as email body data, not additional email headers", () => {
    const cause = "Elder Support & Animal Welfare\nBCC: someone@example.com";
    const { mailto, body } = emailDraft(cause);
    expect(body).toContain(`Chosen cause: ${cause}`);
    expect([...mailto.searchParams.keys()]).toEqual(["subject", "body"]);
    expect(mailto.searchParams.has("bcc")).toBe(false);
  });

  it("shows manual review, payee verification and current eligibility restrictions", () => {
    for (const phrase of [
      "Verify the payee name and UPI ID in your bank app before authorizing payment.",
      "If they do not match the details above, stop and contact us.",
      "After QR / UPI payment, keep your UTR / transaction reference.",
      "manual confirmation against our bank records",
      "We manually review bank credit before issuing a Donation Acknowledgement.",
      "This page cannot confirm payment or issue an automatic acknowledgement or receipt.",
      "Indian citizens using their own Indian funds only.",
      "No foreign contributions are accepted",
      "12AB and 80G applications are pending",
      "Donations made now are not eligible for an 80G tax deduction.",
      "We do not accept cash or use agents",
      "Never pay into private or personal accounts.",
    ]) {
      expect(donate).toContain(phrase);
    }
    expect(donate).toContain('href="/donation-and-refund-policy"');
    expect(donate).toContain("CIN U87300MH2026NPL471397");
    expect(donate).toContain("MH/2026/1110513");
    expect(donate).toContain("AI illustrations of learning, not photographs");
    expect(donate).toContain("ଅଧିକୃତ ଦାନ QR ଓ UPI ID");
    expect(donate).toContain("QR / UPI ପେମେଣ୍ଟ ପରେ");
    expect(donate).toContain("UTR / ଟ୍ରାଞ୍ଜାକ୍ସନ ରେଫରେନ୍ସ ରଖନ୍ତୁ");
    expect(donate).toContain("ମାନୁଆଲ ନିଶ୍ଚିତକରଣ");
  });
});
