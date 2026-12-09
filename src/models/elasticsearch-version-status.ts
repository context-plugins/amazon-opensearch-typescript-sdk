import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esOptionStatusSchema, type EsOptionStatus } from "./es-option-status.js";

export type ElasticsearchVersionStatus = {
  /** Specifies the Elasticsearch version for the specified Elasticsearch domain. */
  options: string;
  status: EsOptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticsearchVersionStatusSchema: Schema<ElasticsearchVersionStatus> =
  s.object<ElasticsearchVersionStatus>(
    {
      options: s.string(),
      status: esOptionStatusSchema,
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
