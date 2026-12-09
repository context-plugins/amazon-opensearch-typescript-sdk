import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSecurityPolicyRequest = {
  /** The type of security policy. */
  type: string;
  /** The name of the security policy. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSecurityPolicyRequestSchema: Schema<GetSecurityPolicyRequest> =
  s.object<GetSecurityPolicyRequest>(
    {
      type: s.string(),
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
