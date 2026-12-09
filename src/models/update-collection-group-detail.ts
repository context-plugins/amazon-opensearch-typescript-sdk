import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collectionGroupCapacityLimitsSchema,
  type CollectionGroupCapacityLimits,
} from "./collection-group-capacity-limits.js";

export type UpdateCollectionGroupDetail = {
  /** The unique identifier of the collection group. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the collection group. */
  arn?: string;
  /** The name of the collection group. */
  name?: string;
  /** The description of the collection group. */
  description?: string;
  capacityLimits?: CollectionGroupCapacityLimits;
  /** The Epoch time when the collection group was created. */
  createdDate?: number;
  /** The date and time when the collection group was last modified. */
  lastModifiedDate?: number;
  /** The generation of Amazon OpenSearch Serverless for the collection group. */
  generation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCollectionGroupDetailSchema: Schema<UpdateCollectionGroupDetail> =
  s.object<UpdateCollectionGroupDetail>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      capacityLimits: s.optional(s.lazy(() => collectionGroupCapacityLimitsSchema)),
      createdDate: s.optional(s.int()),
      lastModifiedDate: s.optional(s.int()),
      generation: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
