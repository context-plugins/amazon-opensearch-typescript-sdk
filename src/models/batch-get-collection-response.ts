import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collectionDetailSchema, type CollectionDetail } from "./collection-detail.js";
import { collectionErrorDetailSchema, type CollectionErrorDetail } from "./collection-error-detail.js";

export type BatchGetCollectionResponse = {
  /** Details about each collection. */
  collectionDetails?: CollectionDetail[];
  /** Error information for the request. */
  collectionErrorDetails?: CollectionErrorDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCollectionResponseSchema: Schema<BatchGetCollectionResponse> =
  s.object<BatchGetCollectionResponse>(
    {
      collectionDetails: s.optional(s.array(s.lazy(() => collectionDetailSchema))),
      collectionErrorDetails: s.optional(s.array(s.lazy(() => collectionErrorDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
