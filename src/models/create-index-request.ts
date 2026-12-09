import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateIndexRequest = {
  /** The unique identifier of the collection in which to create the index. */
  id: string;
  /**
   * The name of the index to create. Index names must be lowercase and can't begin with underscores
   * (_) or hyphens (-).
   */
  indexName: string;
  /** The JSON schema definition for the index, including field mappings and settings. */
  indexSchema?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIndexRequestSchema: Schema<CreateIndexRequest> = s.object<CreateIndexRequest>(
  {
    id: s.string(),
    indexName: s.string(),
    indexSchema: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
