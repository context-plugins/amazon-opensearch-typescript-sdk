import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityPolicyStats = {
  /** The number of encryption policies in the current account. */
  encryptionPolicyCount?: number;
  /** The number of network policies in the current account. */
  networkPolicyCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityPolicyStatsSchema: Schema<SecurityPolicyStats> = s.object<SecurityPolicyStats>(
  {
    encryptionPolicyCount: s.optional(s.int()),
    networkPolicyCount: s.optional(s.int()),
    _keysMap: {
      encryptionPolicyCount: "EncryptionPolicyCount",
      networkPolicyCount: "NetworkPolicyCount",
    },
  },
  { additionalProperties: s.json() },
);
