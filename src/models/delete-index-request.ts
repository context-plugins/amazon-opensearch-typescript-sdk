import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIndexRequest = {
  /** The unique identifier of the collection containing the index to delete. */
  id: string;
  /** The name of the index to delete. */
  indexName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIndexRequestSchema: Schema<DeleteIndexRequest> = s.object<DeleteIndexRequest>(
  {
    id: s.string(),
    indexName: s.string(),
  },
  { additionalProperties: s.json() },
);
