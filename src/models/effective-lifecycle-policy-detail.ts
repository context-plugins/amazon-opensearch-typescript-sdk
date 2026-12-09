import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EffectiveLifecyclePolicyDetail = {
  /** The type of lifecycle policy. */
  type?: string;
  /** The name of the OpenSearch Serverless index resource. */
  resource?: string;
  /** The name of the lifecycle policy. */
  policyName?: string;
  /**
   * The type of OpenSearch Serverless resource. Currently, the only supported resource is index.
   */
  resourceType?: string;
  /**
   * The minimum number of index retention in days or hours. This is an optional parameter that will
   * return only if it’s set.
   */
  retentionPeriod?: string;
  /**
   * The minimum number of index retention days set. That is an optional param that will return as
   * true if the minimum number of days or hours is not set to a index resource.
   */
  noMinRetentionPeriod?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const effectiveLifecyclePolicyDetailSchema: Schema<EffectiveLifecyclePolicyDetail> =
  s.object<EffectiveLifecyclePolicyDetail>(
    {
      type: s.optional(s.string()),
      resource: s.optional(s.string()),
      policyName: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      retentionPeriod: s.optional(s.string()),
      noMinRetentionPeriod: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
