import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aossTagSchema, type AossTag } from "./aoss-tag.js";
import {
  collectionGroupCapacityLimitsSchema,
  type CollectionGroupCapacityLimits,
} from "./collection-group-capacity-limits.js";
import { currentCapacitySchema, type CurrentCapacity } from "./current-capacity.js";

export type CollectionGroupDetail = {
  /** The unique identifier of the collection group. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the collection group. */
  arn?: string;
  /** The name of the collection group. */
  name?: string;
  /** Indicates whether standby replicas are used for the collection group. */
  standbyReplicas?: string;
  /** The description of the collection group. */
  description?: string;
  /** A map of key-value pairs associated with the collection group. */
  tags?: AossTag[];
  /** The Epoch time when the collection group was created. */
  createdDate?: number;
  capacityLimits?: CollectionGroupCapacityLimits;
  currentCapacity?: CurrentCapacity;
  /** The number of collections associated with the collection group. */
  numberOfCollections?: number;
  /** The generation of Amazon OpenSearch Serverless for the collection group. */
  generation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectionGroupDetailSchema: Schema<CollectionGroupDetail> = s.object<CollectionGroupDetail>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    standbyReplicas: s.optional(s.string()),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => aossTagSchema))),
    createdDate: s.optional(s.int()),
    capacityLimits: s.optional(s.lazy(() => collectionGroupCapacityLimitsSchema)),
    currentCapacity: s.optional(s.lazy(() => currentCapacitySchema)),
    numberOfCollections: s.optional(s.int()),
    generation: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
