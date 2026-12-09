import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessPolicySummary = {
  /** The type of access policy. Currently, the only available type is data. */
  type?: string;
  /** The name of the access policy. */
  name?: string;
  /** The version of the policy. */
  policyVersion?: string;
  /** The description of the access policy. */
  description?: string;
  /** The Epoch time when the access policy was created. */
  createdDate?: number;
  /** The date and time when the collection was last modified. */
  lastModifiedDate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPolicySummarySchema: Schema<AccessPolicySummary> = s.object<AccessPolicySummary>(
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
