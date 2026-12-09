import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicyDetailSchema, type LifecyclePolicyDetail } from "./lifecycle-policy-detail.js";
import {
  lifecyclePolicyErrorDetailSchema,
  type LifecyclePolicyErrorDetail,
} from "./lifecycle-policy-error-detail.js";

export type BatchGetLifecyclePolicyResponse = {
  /** A list of lifecycle policies matched to the input policy name and policy type. */
  lifecyclePolicyDetails?: LifecyclePolicyDetail[];
  /** A list of lifecycle policy names and policy types for which retrieval failed. */
  lifecyclePolicyErrorDetails?: LifecyclePolicyErrorDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetLifecyclePolicyResponseSchema: Schema<BatchGetLifecyclePolicyResponse> =
  s.object<BatchGetLifecyclePolicyResponse>(
    {
      lifecyclePolicyDetails: s.optional(s.array(s.lazy(() => lifecyclePolicyDetailSchema))),
      lifecyclePolicyErrorDetails: s.optional(s.array(s.lazy(() => lifecyclePolicyErrorDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
