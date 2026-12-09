import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCollectionGroupRequest = {
  /** The unique identifier of the collection group to delete. */
  id: string;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCollectionGroupRequestSchema: Schema<DeleteCollectionGroupRequest> =
  s.object<DeleteCollectionGroupRequest>(
    {
      id: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
