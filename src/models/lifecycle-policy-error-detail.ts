import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecyclePolicyErrorDetail = {
  /** The type of lifecycle policy. */
  type?: string;
  /** The name of the lifecycle policy. */
  name?: string;
  /** A description of the error. For example, The specified Lifecycle Policy is not found. */
  errorMessage?: string;
  /** The error code for the request. For example, NOT_FOUND. */
  errorCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyErrorDetailSchema: Schema<LifecyclePolicyErrorDetail> =
  s.object<LifecyclePolicyErrorDetail>(
    {
      type: s.optional(s.string()),
      name: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      errorCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
