import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPolicyDetailSchema, type AccessPolicyDetail } from "./access-policy-detail.js";

export type UpdateAccessPolicyResponse = {
  accessPolicyDetail?: AccessPolicyDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAccessPolicyResponseSchema: Schema<UpdateAccessPolicyResponse> =
  s.object<UpdateAccessPolicyResponse>(
    {
      accessPolicyDetail: s.optional(s.lazy(() => accessPolicyDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
