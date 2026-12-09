import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIndexResponse = {
  /**
   * The JSON schema of the index including mappings, settings, and semantic enrichment
   * configuration.
   */
  indexSchema: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIndexResponseSchema: Schema<GetIndexResponse> = s.object<GetIndexResponse>(
  {
    indexSchema: s.record(s.string(), s.unknown()),
    _keysMap: {
      indexSchema: "IndexSchema",
    },
  },
  { additionalProperties: s.json() },
);
