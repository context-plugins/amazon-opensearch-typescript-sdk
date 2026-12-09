import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeReservedInstanceOfferingSchema,
  type InstanceTypeReservedInstanceOffering,
} from "./instance-type-reserved-instance-offering.js";
import {
  paymentOptionAmazonOpenSearchServiceOpenSearchApiSchema,
  type PaymentOptionAmazonOpenSearchServiceOpenSearchApi,
} from "./payment-option-amazon-open-search-service-open-search-api.js";
import { recurringChargeSchema, type RecurringCharge } from "./recurring-charge.js";

export type ReservedInstanceOffering = {
  /** The unique identifier of the Reserved Instance offering. */
  reservedInstanceOfferingId?: string;
  /** The OpenSearch instance type offered by the Reserved Instance offering. */
  instanceType?: InstanceTypeReservedInstanceOffering;
  /** The duration, in seconds, for which the offering will reserve the OpenSearch instance. */
  duration?: number;
  /** The upfront fixed charge you will pay to purchase the specific Reserved Instance offering. */
  fixedPrice?: number;
  /** The hourly rate at which you're charged for the domain using this Reserved Instance. */
  usagePrice?: number;
  /** The currency code for the Reserved Instance offering. */
  currencyCode?: string;
  /** Payment option for the Reserved Instance offering */
  paymentOption?: PaymentOptionAmazonOpenSearchServiceOpenSearchApi;
  /**
   * The recurring charge to your account, regardless of whether you creates any domains using the
   * offering.
   */
  recurringCharges?: RecurringCharge[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstanceOfferingSchema: Schema<ReservedInstanceOffering> =
  s.object<ReservedInstanceOffering>(
    {
      reservedInstanceOfferingId: s.optional(s.string()),
      instanceType: s.optional(s.lazy(() => instanceTypeReservedInstanceOfferingSchema)),
      duration: s.optional(s.int()),
      fixedPrice: s.optional(s.float64()),
      usagePrice: s.optional(s.float64()),
      currencyCode: s.optional(s.string()),
      paymentOption: s.optional(s.lazy(() => paymentOptionAmazonOpenSearchServiceOpenSearchApiSchema)),
      recurringCharges: s.optional(s.array(s.lazy(() => recurringChargeSchema))),
      _keysMap: {
        reservedInstanceOfferingId: "ReservedInstanceOfferingId",
        instanceType: "InstanceType",
        duration: "Duration",
        fixedPrice: "FixedPrice",
        usagePrice: "UsagePrice",
        currencyCode: "CurrencyCode",
        paymentOption: "PaymentOption",
        recurringCharges: "RecurringCharges",
      },
    },
    { additionalProperties: s.json() },
  );
