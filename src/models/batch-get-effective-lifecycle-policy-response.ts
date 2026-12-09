import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  effectiveLifecyclePolicyDetailSchema,
  type EffectiveLifecyclePolicyDetail,
} from "./effective-lifecycle-policy-detail.js";
import {
  effectiveLifecyclePolicyErrorDetailSchema,
  type EffectiveLifecyclePolicyErrorDetail,
} from "./effective-lifecycle-policy-error-detail.js";

export type BatchGetEffectiveLifecyclePolicyResponse = {
  /** A list of lifecycle policies applied to the OpenSearch Serverless indexes. */
  effectiveLifecyclePolicyDetails?: EffectiveLifecyclePolicyDetail[];
  /** A list of resources for which retrieval failed. */
  effectiveLifecyclePolicyErrorDetails?: EffectiveLifecyclePolicyErrorDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetEffectiveLifecyclePolicyResponseSchema: Schema<BatchGetEffectiveLifecyclePolicyResponse> =
  s.object<BatchGetEffectiveLifecyclePolicyResponse>(
    {
      effectiveLifecyclePolicyDetails: s.optional(
        s.array(s.lazy(() => effectiveLifecyclePolicyDetailSchema)),
      ),
      effectiveLifecyclePolicyErrorDetails: s.optional(
        s.array(s.lazy(() => effectiveLifecyclePolicyErrorDetailSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
