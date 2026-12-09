import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collectionGroupDetailSchema, type CollectionGroupDetail } from "./collection-group-detail.js";
import {
  collectionGroupErrorDetailSchema,
  type CollectionGroupErrorDetail,
} from "./collection-group-error-detail.js";

export type BatchGetCollectionGroupResponse = {
  /** Details about each collection group. */
  collectionGroupDetails?: CollectionGroupDetail[];
  /** Error information for the request. */
  collectionGroupErrorDetails?: CollectionGroupErrorDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCollectionGroupResponseSchema: Schema<BatchGetCollectionGroupResponse> =
  s.object<BatchGetCollectionGroupResponse>(
    {
      collectionGroupDetails: s.optional(s.array(s.lazy(() => collectionGroupDetailSchema))),
      collectionGroupErrorDetails: s.optional(s.array(s.lazy(() => collectionGroupErrorDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
