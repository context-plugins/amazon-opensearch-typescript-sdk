import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityConfigStats = {
  /** The number of security configurations in the current account. */
  samlConfigCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityConfigStatsSchema: Schema<SecurityConfigStats> = s.object<SecurityConfigStats>(
  {
    samlConfigCount: s.optional(s.int()),
    _keysMap: {
      samlConfigCount: "SamlConfigCount",
    },
  },
  { additionalProperties: s.json() },
);
