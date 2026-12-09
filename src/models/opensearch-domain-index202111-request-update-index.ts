import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchDomainIndex202111RequestUpdateIndex = {
  /**
   * The updated JSON schema for the index including any changes to mappings, settings, and semantic
   * enrichment configuration.
   */
  indexSchema: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainIndex202111RequestUpdateIndexSchema: Schema<OpensearchDomainIndex202111RequestUpdateIndex> =
  s.object<OpensearchDomainIndex202111RequestUpdateIndex>(
    {
      indexSchema: s.record(s.string(), s.unknown()),
      _keysMap: {
        indexSchema: "IndexSchema",
      },
    },
    { additionalProperties: s.json() },
  );
