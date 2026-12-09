import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeReservedInstanceSchema,
  type InstanceTypeReservedInstance,
} from "./instance-type-reserved-instance.js";
import {
  paymentOptionReservedInstanceSchema,
  type PaymentOptionReservedInstance,
} from "./payment-option-reserved-instance.js";
import { recurringChargeSchema, type RecurringCharge } from "./recurring-charge.js";

export type ReservedInstance = {
  /** The customer-specified identifier to track this reservation. */
  reservationName?: string;
  /** The unique identifier for the reservation. */
  reservedInstanceId?: string;
  /** The unique identifier of the billing subscription. */
  billingSubscriptionId?: number;
  /** The unique identifier of the Reserved Instance offering. */
  reservedInstanceOfferingId?: string;
  /** The OpenSearch instance type offered by theReserved Instance offering. */
  instanceType?: InstanceTypeReservedInstance;
  /** The date and time when the reservation was purchased. */
  startTime?: Date;
  /** The duration, in seconds, for which the OpenSearch instance is reserved. */
  duration?: number;
  /** The upfront fixed charge you will paid to purchase the specific Reserved Instance offering. */
  fixedPrice?: number;
  /** The hourly rate at which you're charged for the domain using this Reserved Instance. */
  usagePrice?: number;
  /** The currency code for the offering. */
  currencyCode?: string;
  /** The number of OpenSearch instances that have been reserved. */
  instanceCount?: number;
  /** The state of the Reserved Instance. */
  state?: string;
  /** The payment option as defined in the Reserved Instance offering. */
  paymentOption?: PaymentOptionReservedInstance;
  /**
   * The recurring charge to your account, regardless of whether you create any domains using the
   * Reserved Instance offering.
   */
  recurringCharges?: RecurringCharge[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstanceSchema: Schema<ReservedInstance> = s.object<ReservedInstance>(
  {
    reservationName: s.optional(s.string()),
    reservedInstanceId: s.optional(s.string()),
    billingSubscriptionId: s.optional(s.int()),
    reservedInstanceOfferingId: s.optional(s.string()),
    instanceType: s.optional(s.lazy(() => instanceTypeReservedInstanceSchema)),
    startTime: s.optional(s.dateTime()),
    duration: s.optional(s.int()),
    fixedPrice: s.optional(s.float64()),
    usagePrice: s.optional(s.float64()),
    currencyCode: s.optional(s.string()),
    instanceCount: s.optional(s.int()),
    state: s.optional(s.string()),
    paymentOption: s.optional(s.lazy(() => paymentOptionReservedInstanceSchema)),
    recurringCharges: s.optional(s.array(s.lazy(() => recurringChargeSchema))),
    _keysMap: {
      reservationName: "ReservationName",
      reservedInstanceId: "ReservedInstanceId",
      billingSubscriptionId: "BillingSubscriptionId",
      reservedInstanceOfferingId: "ReservedInstanceOfferingId",
      instanceType: "InstanceType",
      startTime: "StartTime",
      duration: "Duration",
      fixedPrice: "FixedPrice",
      usagePrice: "UsagePrice",
      currencyCode: "CurrencyCode",
      instanceCount: "InstanceCount",
      state: "State",
      paymentOption: "PaymentOption",
      recurringCharges: "RecurringCharges",
    },
  },
  { additionalProperties: s.json() },
);
