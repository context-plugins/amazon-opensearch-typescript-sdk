import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityLimits = {
  /** The maximum indexing capacity for collections. */
  maxIndexingCapacityInOcu?: number;
  /** The maximum search capacity for collections. */
  maxSearchCapacityInOcu?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityLimitsSchema: Schema<CapacityLimits> = s.object<CapacityLimits>(
  {
    maxIndexingCapacityInOcu: s.optional(s.int()),
    maxSearchCapacityInOcu: s.optional(s.int()),
    _keysMap: {
      maxIndexingCapacityInOcu: "maxIndexingCapacityInOCU",
      maxSearchCapacityInOcu: "maxSearchCapacityInOCU",
    },
  },
  { additionalProperties: s.json() },
);
