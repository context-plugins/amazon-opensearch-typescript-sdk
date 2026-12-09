import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3VectorsEngine = {
  /** Enables S3 vectors engine features. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3VectorsEngineSchema: Schema<S3VectorsEngine> = s.object<S3VectorsEngine>(
  {
    enabled: s.optional(s.boolean()),
    _keysMap: {
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
