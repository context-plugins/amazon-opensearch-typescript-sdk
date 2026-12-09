import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option as defined in the reserved Elasticsearch instance offering. */
export const PaymentOptionReservedElasticsearchInstance = {
  AllUpfront: "ALL_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
  NoUpfront: "NO_UPFRONT",
} as const;
export type PaymentOptionReservedElasticsearchInstance =
  | (typeof PaymentOptionReservedElasticsearchInstance)[keyof typeof PaymentOptionReservedElasticsearchInstance]
  | (string & {});

export const paymentOptionReservedElasticsearchInstanceSchema: EnumSchema<PaymentOptionReservedElasticsearchInstance> =
  s.enumOf<PaymentOptionReservedElasticsearchInstance>(PaymentOptionReservedElasticsearchInstance);
