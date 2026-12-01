import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";

const { donationMocks, mockGetDb, mockFetch, mockNotifyOwner } = vi.hoisted(
  () => ({
    donationMocks: {
      donation: { create: vi.fn(), getRecord: vi.fn(), updateStatus: vi.fn() },
      memorialDonation: {
        create: vi.fn(),
        getRecord: vi.fn(),
        updateStatus: vi.fn(),
      },
      occasionDonation: {
        create: vi.fn(),
        getRecord: vi.fn(),
        updateStatus: vi.fn(),
      },
    },
    mockGetDb: vi.fn(),
    mockFetch: vi.fn(),
    mockNotifyOwner: vi.fn(),
  })
);

vi.mock("./db", () => ({
  createDonation: donationMocks.donation.create,
  createMemorialDonation: donationMocks.memorialDonation.create,
  createOccasionDonation: donationMocks.occasionDonation.create,
  getDonationPaymentRecord: donationMocks.donation.getRecord,
  getMemorialDonationPaymentRecord: donationMocks.memorialDonation.getRecord,
  getOccasionDonationPaymentRecord: donationMocks.occasionDonation.getRecord,
  updateDonationStatus: donationMocks.donation.updateStatus,
  updateMemorialDonationStatus: donationMocks.memorialDonation.updateStatus,
  updateOccasionDonationStatus: donationMocks.occasionDonation.updateStatus,
  getDb: mockGetDb,
}));

vi.mock("./_core/notification", () => ({
  notifyOwner: mockNotifyOwner,
}));

import { appRouter } from "./routers";

const donationTypes = [
  "donation",
  "memorialDonation",
  "occasionDonation",
] as const;

const donationInput = {
  donorName: "Test Donor",
  donorEmail: "donor@example.com",
  amount: 500,
  honoreeName: "Remembered Person",
  celebrantName: "Celebrated Person",
};

const legacyOrderId = "order_legacy_test";
const legacyPaymentId = "pay_legacy_test";
const testSecret = "local-test-secret-not-a-real-key";

function publicCaller() {
  const ctx: TrpcContext = {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as TrpcContext["res"],
  };
  return appRouter.createCaller(ctx);
}

function expectNoCheckoutSideEffects() {
  for (const mocks of Object.values(donationMocks)) {
    expect(mocks.create).not.toHaveBeenCalled();
    expect(mocks.getRecord).not.toHaveBeenCalled();
    expect(mocks.updateStatus).not.toHaveBeenCalled();
  }
  expect(mockGetDb).not.toHaveBeenCalled();
  expect(mockFetch).not.toHaveBeenCalled();
  expect(mockNotifyOwner).not.toHaveBeenCalled();
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("fetch", mockFetch);
  vi.stubEnv("RAZORPAY_KEY_ID", "local-test-key-not-a-real-key");
  vi.stubEnv("RAZORPAY_KEY_SECRET", testSecret);
  mockGetDb.mockResolvedValue(null);
  mockNotifyOwner.mockResolvedValue(true);
  for (const mocks of Object.values(donationMocks)) {
    mocks.create.mockResolvedValue({ id: 7 });
    mocks.getRecord.mockResolvedValue({
      id: 7,
      razorpayOrderId: legacyOrderId,
      status: "pending",
    });
    mocks.updateStatus.mockResolvedValue(undefined);
  }
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe.each(donationTypes)("%s QR-only checkout", donationType => {
  it.each([true, false])(
    "blocks new orders without side effects (provider configured: %s)",
    async configured => {
      if (!configured) {
        vi.stubEnv("RAZORPAY_KEY_ID", undefined);
        vi.stubEnv("RAZORPAY_KEY_SECRET", undefined);
      }

      await expect(
        publicCaller()[donationType].createOrder(donationInput)
      ).rejects.toMatchObject({
        code: "PRECONDITION_FAILED",
        message: expect.stringMatching(/QR code on \/donate/),
      });
      expectNoCheckoutSideEffects();
    }
  );

  it("blocks checkout before input parsing or any side effects", async () => {
    await expect(
      publicCaller()[donationType].createOrder({
        ...donationInput,
        amount: 0,
        donorEmail: "invalid-email",
      })
    ).rejects.toMatchObject({ code: "PRECONDITION_FAILED" });
    expectNoCheckoutSideEffects();
  });

  it("keeps the non-payment pledge endpoint available", async () => {
    await expect(
      publicCaller()[donationType].create(donationInput)
    ).resolves.toEqual({ id: 7 });

    expect(donationMocks[donationType].create).toHaveBeenCalledOnce();
    expect(donationMocks[donationType].create).toHaveBeenCalledWith(
      expect.objectContaining({
        donorName: donationInput.donorName,
        donorEmail: donationInput.donorEmail,
        amount: donationInput.amount,
      })
    );
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("still verifies an existing legacy payment against its stored order", async () => {
    const signature = createHmac("sha256", testSecret)
      .update(`${legacyOrderId}|${legacyPaymentId}`)
      .digest("hex");

    await expect(
      publicCaller()[donationType].verifyPayment({
        donationId: 7,
        razorpay_order_id: legacyOrderId,
        razorpay_payment_id: legacyPaymentId,
        razorpay_signature: signature,
      })
    ).resolves.toEqual({ success: true, paymentId: legacyPaymentId });

    expect(donationMocks[donationType].getRecord).toHaveBeenCalledWith(7);
    expect(donationMocks[donationType].updateStatus).toHaveBeenCalledWith(
      7,
      "completed",
      legacyPaymentId
    );
    for (const mocks of Object.values(donationMocks)) {
      expect(mocks.create).not.toHaveBeenCalled();
    }
    expect(mockFetch).not.toHaveBeenCalled();
  });
});
