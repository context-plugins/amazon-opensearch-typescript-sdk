import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetCollectionGroupRequest = {
  /** A list of collection group IDs. You can't provide names and IDs in the same request. */
  ids?: string[];
  /** A list of collection group names. You can't provide names and IDs in the same request. */
  names?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCollectionGroupRequestSchema: Schema<BatchGetCollectionGroupRequest> =
  s.object<BatchGetCollectionGroupRequest>(
    {
      ids: s.optional(s.array(s.string())),
      names: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
