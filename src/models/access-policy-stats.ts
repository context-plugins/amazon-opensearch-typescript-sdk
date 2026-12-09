import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessPolicyStats = {
  /** The number of data access policies in the current account. */
  dataPolicyCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPolicyStatsSchema: Schema<AccessPolicyStats> = s.object<AccessPolicyStats>(
  {
    dataPolicyCount: s.optional(s.int()),
    _keysMap: {
      dataPolicyCount: "DataPolicyCount",
    },
  },
  { additionalProperties: s.json() },
);
