import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticsearchInstanceTypeSchema,
  type ElasticsearchInstanceType,
} from "./elasticsearch-instance-type.js";
import {
  paymentOptionReservedElasticsearchInstanceSchema,
  type PaymentOptionReservedElasticsearchInstance,
} from "./payment-option-reserved-elasticsearch-instance.js";
import { recurringChargeSchema, type RecurringCharge } from "./recurring-charge.js";

export type ReservedElasticsearchInstance = {
  /** The customer-specified identifier to track this reservation. */
  reservationName?: string;
  /** The unique identifier for the reservation. */
  reservedElasticsearchInstanceId?: string;
  /** The offering identifier. */
  reservedElasticsearchInstanceOfferingId?: string;
  /** The Elasticsearch instance type offered by the reserved instance offering. */
  elasticsearchInstanceType?: ElasticsearchInstanceType;
  /** The time the reservation started. */
  startTime?: Date;
  /** The duration, in seconds, for which the Elasticsearch instance is reserved. */
  duration?: number;
  /**
   * The upfront fixed charge you will paid to purchase the specific reserved Elasticsearch instance
   * offering.
   */
  fixedPrice?: number;
  /** The rate you are charged for each hour for the domain that is using this reserved instance. */
  usagePrice?: number;
  /** The currency code for the reserved Elasticsearch instance offering. */
  currencyCode?: string;
  /** The number of Elasticsearch instances that have been reserved. */
  elasticsearchInstanceCount?: number;
  /** The state of the reserved Elasticsearch instance. */
  state?: string;
  /** The payment option as defined in the reserved Elasticsearch instance offering. */
  paymentOption?: PaymentOptionReservedElasticsearchInstance;
  /**
   * The charge to your account regardless of whether you are creating any domains using the
   * instance offering.
   */
  recurringCharges?: RecurringCharge[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedElasticsearchInstanceSchema: Schema<ReservedElasticsearchInstance> =
  s.object<ReservedElasticsearchInstance>(
    {
      reservationName: s.optional(s.string()),
      reservedElasticsearchInstanceId: s.optional(s.string()),
      reservedElasticsearchInstanceOfferingId: s.optional(s.string()),
      elasticsearchInstanceType: s.optional(s.lazy(() => elasticsearchInstanceTypeSchema)),
      startTime: s.optional(s.dateTime()),
      duration: s.optional(s.int()),
      fixedPrice: s.optional(s.float64()),
      usagePrice: s.optional(s.float64()),
      currencyCode: s.optional(s.string()),
      elasticsearchInstanceCount: s.optional(s.int()),
      state: s.optional(s.string()),
      paymentOption: s.optional(s.lazy(() => paymentOptionReservedElasticsearchInstanceSchema)),
      recurringCharges: s.optional(s.array(s.lazy(() => recurringChargeSchema))),
      _keysMap: {
        reservationName: "ReservationName",
        reservedElasticsearchInstanceId: "ReservedElasticsearchInstanceId",
        reservedElasticsearchInstanceOfferingId: "ReservedElasticsearchInstanceOfferingId",
        elasticsearchInstanceType: "ElasticsearchInstanceType",
        startTime: "StartTime",
        duration: "Duration",
        fixedPrice: "FixedPrice",
        usagePrice: "UsagePrice",
        currencyCode: "CurrencyCode",
        elasticsearchInstanceCount: "ElasticsearchInstanceCount",
        state: "State",
        paymentOption: "PaymentOption",
        recurringCharges: "RecurringCharges",
      },
    },
    { additionalProperties: s.json() },
  );
