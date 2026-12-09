import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PurchaseReservedElasticsearchInstanceOfferingResponse = {
  /** Details of the reserved Elasticsearch instance which was purchased. */
  reservedElasticsearchInstanceId?: string;
  /** The customer-specified identifier used to track this reservation. */
  reservationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseReservedElasticsearchInstanceOfferingResponseSchema: Schema<PurchaseReservedElasticsearchInstanceOfferingResponse> =
  s.object<PurchaseReservedElasticsearchInstanceOfferingResponse>(
    {
      reservedElasticsearchInstanceId: s.optional(s.string()),
      reservationName: s.optional(s.string()),
      _keysMap: {
        reservedElasticsearchInstanceId: "ReservedElasticsearchInstanceId",
        reservationName: "ReservationName",
      },
    },
    { additionalProperties: s.json() },
  );
