import { TRPCError } from "@trpc/server";
import { publicProcedure } from "./_core/trpc.js";

// Reject before input parsing or resolver side effects, while retaining the
// legacy order input/output contracts and leaving payment verification active.
export const onlineCheckoutProcedure = publicProcedure.use(() => {
  throw new TRPCError({
    code: "PRECONDITION_FAILED",
    message:
      "Online payment checkout is no longer available. Please scan the donation QR code on /donate to donate.",
  });
});
