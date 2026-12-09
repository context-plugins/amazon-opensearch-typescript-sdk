import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityPolicyDetailSchema, type SecurityPolicyDetail } from "./security-policy-detail.js";

export type GetSecurityPolicyResponse = {
  securityPolicyDetail?: SecurityPolicyDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSecurityPolicyResponseSchema: Schema<GetSecurityPolicyResponse> =
  s.object<GetSecurityPolicyResponse>(
    {
      securityPolicyDetail: s.optional(s.lazy(() => securityPolicyDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
