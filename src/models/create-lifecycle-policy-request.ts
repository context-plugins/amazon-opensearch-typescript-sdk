import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLifecyclePolicyRequest = {
  /** The type of lifecycle policy. */
  type: string;
  /** The name of the lifecycle policy. */
  name: string;
  /** A description of the lifecycle policy. */
  description?: string;
  /** The JSON policy document to use as the content for the lifecycle policy. */
  policy: string;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLifecyclePolicyRequestSchema: Schema<CreateLifecyclePolicyRequest> =
  s.object<CreateLifecyclePolicyRequest>(
    {
      type: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      policy: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
