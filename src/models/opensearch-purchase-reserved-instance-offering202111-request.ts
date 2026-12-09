import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchPurchaseReservedInstanceOffering202111Request = {
  /** The ID of the Reserved Instance offering to purchase. */
  reservedInstanceOfferingId: string;
  /** A customer-specified identifier to track this reservation. */
  reservationName: string;
  /** The number of OpenSearch instances to reserve. */
  instanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchPurchaseReservedInstanceOffering202111RequestSchema: Schema<OpensearchPurchaseReservedInstanceOffering202111Request> =
  s.object<OpensearchPurchaseReservedInstanceOffering202111Request>(
    {
      reservedInstanceOfferingId: s.string(),
      reservationName: s.string(),
      instanceCount: s.optional(s.int()),
      _keysMap: {
        reservedInstanceOfferingId: "ReservedInstanceOfferingId",
        reservationName: "ReservationName",
        instanceCount: "InstanceCount",
      },
    },
    { additionalProperties: s.json() },
  );
