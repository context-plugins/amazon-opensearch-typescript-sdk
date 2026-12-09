import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esOptionStatusSchema, type EsOptionStatus } from "./es-option-status.js";

export type EsAdvancedOptionsStatus = {
  /** Specifies the status of advanced options for the specified Elasticsearch domain. */
  options: Record<string, string>;
  status: EsOptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esAdvancedOptionsStatusSchema: Schema<EsAdvancedOptionsStatus> =
  s.object<EsAdvancedOptionsStatus>(
    {
      options: s.record(s.string(), s.string()),
      status: esOptionStatusSchema,
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
