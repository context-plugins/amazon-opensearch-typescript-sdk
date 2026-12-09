import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EffectiveLifecyclePolicyErrorDetail = {
  /** The type of lifecycle policy. */
  type?: string;
  /** The name of OpenSearch Serverless index resource. */
  resource?: string;
  /** A description of the error. For example, The specified Index resource is not found. */
  errorMessage?: string;
  /** The error code for the request. */
  errorCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const effectiveLifecyclePolicyErrorDetailSchema: Schema<EffectiveLifecyclePolicyErrorDetail> =
  s.object<EffectiveLifecyclePolicyErrorDetail>(
    {
      type: s.optional(s.string()),
      resource: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      errorCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
