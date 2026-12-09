import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsPurchaseReservedInstanceOffering201511Request = {
  /** The ID of the reserved Elasticsearch instance offering to purchase. */
  reservedElasticsearchInstanceOfferingId: string;
  /** A customer-specified identifier to track this reservation. */
  reservationName: string;
  /** The number of Elasticsearch instances to reserve. */
  instanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esPurchaseReservedInstanceOffering201511RequestSchema: Schema<EsPurchaseReservedInstanceOffering201511Request> =
  s.object<EsPurchaseReservedInstanceOffering201511Request>(
    {
      reservedElasticsearchInstanceOfferingId: s.string(),
      reservationName: s.string(),
      instanceCount: s.optional(s.int()),
      _keysMap: {
        reservedElasticsearchInstanceOfferingId: "ReservedElasticsearchInstanceOfferingId",
        reservationName: "ReservationName",
        instanceCount: "InstanceCount",
      },
    },
    { additionalProperties: s.json() },
  );
