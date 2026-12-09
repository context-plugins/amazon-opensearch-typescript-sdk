import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aossTagSchema, type AossTag } from "./aoss-tag.js";
import {
  collectionGroupCapacityLimitsSchema,
  type CollectionGroupCapacityLimits,
} from "./collection-group-capacity-limits.js";

export type CreateCollectionGroupRequest = {
  /** The name of the collection group. */
  name: string;
  /** Indicates whether standby replicas should be used for a collection group. */
  standbyReplicas: string;
  /** A description of the collection group. */
  description?: string;
  /**
   * An arbitrary set of tags (key–value pairs) to associate with the OpenSearch Serverless
   * collection group.
   */
  tags?: AossTag[];
  capacityLimits?: CollectionGroupCapacityLimits;
  /**
   * The generation of Amazon OpenSearch Serverless for the collection group. Valid values are
   * CLASSIC and NEXTGEN.
   */
  generation?: string;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCollectionGroupRequestSchema: Schema<CreateCollectionGroupRequest> =
  s.object<CreateCollectionGroupRequest>(
    {
      name: s.string(),
      standbyReplicas: s.string(),
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => aossTagSchema))),
      capacityLimits: s.optional(s.lazy(() => collectionGroupCapacityLimitsSchema)),
      generation: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
