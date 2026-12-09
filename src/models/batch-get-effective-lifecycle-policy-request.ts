import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecyclePolicyResourceIdentifierSchema,
  type LifecyclePolicyResourceIdentifier,
} from "./lifecycle-policy-resource-identifier.js";

export type BatchGetEffectiveLifecyclePolicyRequest = {
  /** The unique identifiers of policy types and resource names. */
  resourceIdentifiers: LifecyclePolicyResourceIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetEffectiveLifecyclePolicyRequestSchema: Schema<BatchGetEffectiveLifecyclePolicyRequest> =
  s.object<BatchGetEffectiveLifecyclePolicyRequest>(
    {
      resourceIdentifiers: s.array(s.lazy(() => lifecyclePolicyResourceIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
