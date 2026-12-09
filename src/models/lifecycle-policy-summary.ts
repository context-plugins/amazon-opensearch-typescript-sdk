import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecyclePolicySummary = {
  /** The type of lifecycle policy. */
  type?: string;
  /** The name of the lifecycle policy. */
  name?: string;
  /** The version of the lifecycle policy. */
  policyVersion?: string;
  /** The description of the lifecycle policy. */
  description?: string;
  /** The Epoch time when the lifecycle policy was created. */
  createdDate?: number;
  /** The date and time when the lifecycle policy was last modified. */
  lastModifiedDate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicySummarySchema: Schema<LifecyclePolicySummary> = s.object<LifecyclePolicySummary>(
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
