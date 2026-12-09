import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchDomainIndex202111Request = {
  /**
   * The name of the index to create. Must be between 1 and 255 characters and follow OpenSearch
   * naming conventions.
   */
  indexName: string;
  /**
   * The JSON schema defining index mappings, settings, and semantic enrichment configuration. The
   * schema specifies which text fields should be automatically enriched for semantic search
   * capabilities and includes OpenSearch index configuration parameters.
   */
  indexSchema: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainIndex202111RequestSchema: Schema<OpensearchDomainIndex202111Request> =
  s.object<OpensearchDomainIndex202111Request>(
    {
      indexName: s.string(),
      indexSchema: s.record(s.string(), s.unknown()),
      _keysMap: {
        indexName: "IndexName",
        indexSchema: "IndexSchema",
      },
    },
    { additionalProperties: s.json() },
  );
