import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPolicyDetailSchema, type AccessPolicyDetail } from "./access-policy-detail.js";

export type GetAccessPolicyResponse = {
  accessPolicyDetail?: AccessPolicyDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccessPolicyResponseSchema: Schema<GetAccessPolicyResponse> =
  s.object<GetAccessPolicyResponse>(
    {
      accessPolicyDetail: s.optional(s.lazy(() => accessPolicyDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
