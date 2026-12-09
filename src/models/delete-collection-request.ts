import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCollectionRequest = {
  /**
   * The unique identifier of the collection. For example, 1iu5usc406kd. The ID is part of the
   * collection endpoint. You can also retrieve it using the ListCollections API.
   */
  id: string;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCollectionRequestSchema: Schema<DeleteCollectionRequest> =
  s.object<DeleteCollectionRequest>(
    {
      id: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
