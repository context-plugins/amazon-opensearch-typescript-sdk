import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateIndexRequest = {
  /** The unique identifier of the collection containing the index to update. */
  id: string;
  /** The name of the index to update. */
  indexName: string;
  /** The updated JSON schema definition for the index, including field mappings and settings. */
  indexSchema?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIndexRequestSchema: Schema<UpdateIndexRequest> = s.object<UpdateIndexRequest>(
  {
    id: s.string(),
    indexName: s.string(),
    indexSchema: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
