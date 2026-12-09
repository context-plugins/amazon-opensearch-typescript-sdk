import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Payment option for the reserved Elasticsearch instance offering */
export const PaymentOption = {
  AllUpfront: "ALL_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
  NoUpfront: "NO_UPFRONT",
} as const;
export type PaymentOption = (typeof PaymentOption)[keyof typeof PaymentOption] | (string & {});

export const paymentOptionSchema: EnumSchema<PaymentOption> = s.enumOf<PaymentOption>(PaymentOption);
