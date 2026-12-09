import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collectionGroupCapacityLimitsSchema,
  type CollectionGroupCapacityLimits,
} from "./collection-group-capacity-limits.js";

export type CollectionGroupSummary = {
  /** The unique identifier of the collection group. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the collection group. */
  arn?: string;
  /** The name of the collection group. */
  name?: string;
  /** The number of collections within the collection group. */
  numberOfCollections?: number;
  /** The Epoch time when the collection group was created. */
  createdDate?: number;
  capacityLimits?: CollectionGroupCapacityLimits;
  /** The generation of Amazon OpenSearch Serverless for the collection group. */
  generation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectionGroupSummarySchema: Schema<CollectionGroupSummary> = s.object<CollectionGroupSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    numberOfCollections: s.optional(s.int()),
    createdDate: s.optional(s.int()),
    capacityLimits: s.optional(s.lazy(() => collectionGroupCapacityLimitsSchema)),
    generation: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
