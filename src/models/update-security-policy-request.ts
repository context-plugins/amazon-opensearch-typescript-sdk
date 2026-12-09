import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSecurityPolicyRequest = {
  /** The type of access policy. */
  type: string;
  /** The name of the policy. */
  name: string;
  /** The version of the policy being updated. */
  policyVersion: string;
  /**
   * A description of the policy. Typically used to store information about the permissions defined
   * in the policy.
   */
  description?: string;
  /** The JSON policy document to use as the content for the new policy. */
  policy?: string;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSecurityPolicyRequestSchema: Schema<UpdateSecurityPolicyRequest> =
  s.object<UpdateSecurityPolicyRequest>(
    {
      type: s.string(),
      name: s.string(),
      policyVersion: s.string(),
      description: s.optional(s.string()),
      policy: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
