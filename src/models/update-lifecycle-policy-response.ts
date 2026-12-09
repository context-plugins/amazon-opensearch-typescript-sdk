import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicyDetailSchema, type LifecyclePolicyDetail } from "./lifecycle-policy-detail.js";

export type UpdateLifecyclePolicyResponse = {
  lifecyclePolicyDetail?: LifecyclePolicyDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLifecyclePolicyResponseSchema: Schema<UpdateLifecyclePolicyResponse> =
  s.object<UpdateLifecyclePolicyResponse>(
    {
      lifecyclePolicyDetail: s.optional(s.lazy(() => lifecyclePolicyDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
