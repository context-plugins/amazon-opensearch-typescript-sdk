import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collectionGroupCapacityLimitsSchema,
  type CollectionGroupCapacityLimits,
} from "./collection-group-capacity-limits.js";

export type UpdateCollectionGroupRequest = {
  /** The unique identifier of the collection group to update. */
  id: string;
  /** A new description for the collection group. */
  description?: string;
  capacityLimits?: CollectionGroupCapacityLimits;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCollectionGroupRequestSchema: Schema<UpdateCollectionGroupRequest> =
  s.object<UpdateCollectionGroupRequest>(
    {
      id: s.string(),
      description: s.optional(s.string()),
      capacityLimits: s.optional(s.lazy(() => collectionGroupCapacityLimitsSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
