import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Payment option for the Reserved Instance offering */
export const PaymentOptionAmazonOpenSearchServiceOpenSearchApi = {
  AllUpfront: "ALL_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
  NoUpfront: "NO_UPFRONT",
} as const;
export type PaymentOptionAmazonOpenSearchServiceOpenSearchApi =
  | (typeof PaymentOptionAmazonOpenSearchServiceOpenSearchApi)[keyof typeof PaymentOptionAmazonOpenSearchServiceOpenSearchApi]
  | (string & {});

export const paymentOptionAmazonOpenSearchServiceOpenSearchApiSchema: EnumSchema<PaymentOptionAmazonOpenSearchServiceOpenSearchApi> =
  s.enumOf<PaymentOptionAmazonOpenSearchServiceOpenSearchApi>(
    PaymentOptionAmazonOpenSearchServiceOpenSearchApi,
  );
