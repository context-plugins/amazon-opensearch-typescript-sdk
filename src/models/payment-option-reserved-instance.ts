import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option as defined in the Reserved Instance offering. */
export const PaymentOptionReservedInstance = {
  AllUpfront: "ALL_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
  NoUpfront: "NO_UPFRONT",
} as const;
export type PaymentOptionReservedInstance =
  | (typeof PaymentOptionReservedInstance)[keyof typeof PaymentOptionReservedInstance]
  | (string & {});

export const paymentOptionReservedInstanceSchema: EnumSchema<PaymentOptionReservedInstance> =
  s.enumOf<PaymentOptionReservedInstance>(PaymentOptionReservedInstance);
