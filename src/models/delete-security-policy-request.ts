import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSecurityPolicyRequest = {
  /** The type of policy. */
  type: string;
  /** The name of the policy to delete. */
  name: string;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSecurityPolicyRequestSchema: Schema<DeleteSecurityPolicyRequest> =
  s.object<DeleteSecurityPolicyRequest>(
    {
      type: s.string(),
      name: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
