import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CollectionGroupCapacityLimits = {
  /** The maximum indexing capacity for collections in the group. */
  maxIndexingCapacityInOcu?: number;
  /** The maximum search capacity for collections in the group. */
  maxSearchCapacityInOcu?: number;
  /** The minimum indexing capacity for collections in the group. */
  minIndexingCapacityInOcu?: number;
  /** The minimum search capacity for collections in the group. */
  minSearchCapacityInOcu?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectionGroupCapacityLimitsSchema: Schema<CollectionGroupCapacityLimits> =
  s.object<CollectionGroupCapacityLimits>(
    {
      maxIndexingCapacityInOcu: s.optional(s.float64()),
      maxSearchCapacityInOcu: s.optional(s.float64()),
      minIndexingCapacityInOcu: s.optional(s.float64()),
      minSearchCapacityInOcu: s.optional(s.float64()),
      _keysMap: {
        maxIndexingCapacityInOcu: "maxIndexingCapacityInOCU",
        maxSearchCapacityInOcu: "maxSearchCapacityInOCU",
        minIndexingCapacityInOcu: "minIndexingCapacityInOCU",
        minSearchCapacityInOcu: "minSearchCapacityInOCU",
      },
    },
    { additionalProperties: s.json() },
  );
