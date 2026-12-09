import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityPolicySummary = {
  /** The type of security policy. */
  type?: string;
  /** The name of the policy. */
  name?: string;
  /** The version of the policy. */
  policyVersion?: string;
  /** The description of the security policy. */
  description?: string;
  /** The date the policy was created. */
  createdDate?: number;
  /** The timestamp of when the policy was last modified. */
  lastModifiedDate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityPolicySummarySchema: Schema<SecurityPolicySummary> = s.object<SecurityPolicySummary>(
  {
    type: s.optional(s.string()),
    name: s.optional(s.string()),
    policyVersion: s.optional(s.string()),
    description: s.optional(s.string()),
    createdDate: s.optional(s.int()),
    lastModifiedDate: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
