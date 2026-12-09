import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecyclePolicyIdentifierSchema,
  type LifecyclePolicyIdentifier,
} from "./lifecycle-policy-identifier.js";

export type BatchGetLifecyclePolicyRequest = {
  /** The unique identifiers of policy types and policy names. */
  identifiers: LifecyclePolicyIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetLifecyclePolicyRequestSchema: Schema<BatchGetLifecyclePolicyRequest> =
  s.object<BatchGetLifecyclePolicyRequest>(
    {
      identifiers: s.array(s.lazy(() => lifecyclePolicyIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
