import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetCollectionRequest = {
  /**
   * A list of collection IDs. You can't provide names and IDs in the same request. The ID is part
   * of the collection endpoint. You can also retrieve it using the ListCollections API.
   */
  ids?: string[];
  /** A list of collection names. You can't provide names and IDs in the same request. */
  names?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCollectionRequestSchema: Schema<BatchGetCollectionRequest> =
  s.object<BatchGetCollectionRequest>(
    {
      ids: s.optional(s.array(s.string())),
      names: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
