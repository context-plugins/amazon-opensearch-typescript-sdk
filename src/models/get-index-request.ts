import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIndexRequest = {
  /** The unique identifier of the collection containing the index. */
  id: string;
  /** The name of the index to retrieve information about. */
  indexName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIndexRequestSchema: Schema<GetIndexRequest> = s.object<GetIndexRequest>(
  {
    id: s.string(),
    indexName: s.string(),
  },
  { additionalProperties: s.json() },
);
