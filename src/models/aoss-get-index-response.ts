import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AossGetIndexResponse = {
  /** The JSON schema definition for the index, including field mappings and settings. */
  indexSchema?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aossGetIndexResponseSchema: Schema<AossGetIndexResponse> = s.object<AossGetIndexResponse>(
  {
    indexSchema: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
