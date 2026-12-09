import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticsearchInstanceTypeSchema,
  type ElasticsearchInstanceType,
} from "./elasticsearch-instance-type.js";
import { paymentOptionSchema, type PaymentOption } from "./payment-option.js";
import { recurringChargeSchema, type RecurringCharge } from "./recurring-charge.js";

export type ReservedElasticsearchInstanceOffering = {
  /** The Elasticsearch reserved instance offering identifier. */
  reservedElasticsearchInstanceOfferingId?: string;
  /** The Elasticsearch instance type offered by the reserved instance offering. */
  elasticsearchInstanceType?: ElasticsearchInstanceType;
  /** The duration, in seconds, for which the offering will reserve the Elasticsearch instance. */
  duration?: number;
  /**
   * The upfront fixed charge you will pay to purchase the specific reserved Elasticsearch instance
   * offering.
   */
  fixedPrice?: number;
  /** The rate you are charged for each hour the domain that is using the offering is running. */
  usagePrice?: number;
  /** The currency code for the reserved Elasticsearch instance offering. */
  currencyCode?: string;
  /** Payment option for the reserved Elasticsearch instance offering */
  paymentOption?: PaymentOption;
  /**
   * The charge to your account regardless of whether you are creating any domains using the
   * instance offering.
   */
  recurringCharges?: RecurringCharge[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedElasticsearchInstanceOfferingSchema: Schema<ReservedElasticsearchInstanceOffering> =
  s.object<ReservedElasticsearchInstanceOffering>(
    {
      reservedElasticsearchInstanceOfferingId: s.optional(s.string()),
      elasticsearchInstanceType: s.optional(s.lazy(() => elasticsearchInstanceTypeSchema)),
      duration: s.optional(s.int()),
      fixedPrice: s.optional(s.float64()),
      usagePrice: s.optional(s.float64()),
      currencyCode: s.optional(s.string()),
      paymentOption: s.optional(s.lazy(() => paymentOptionSchema)),
      recurringCharges: s.optional(s.array(s.lazy(() => recurringChargeSchema))),
      _keysMap: {
        reservedElasticsearchInstanceOfferingId: "ReservedElasticsearchInstanceOfferingId",
        elasticsearchInstanceType: "ElasticsearchInstanceType",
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
