import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPolicyStatsSchema, type AccessPolicyStats } from "./access-policy-stats.js";
import { lifecyclePolicyStatsSchema, type LifecyclePolicyStats } from "./lifecycle-policy-stats.js";
import { securityConfigStatsSchema, type SecurityConfigStats } from "./security-config-stats.js";
import { securityPolicyStatsSchema, type SecurityPolicyStats } from "./security-policy-stats.js";

export type GetPoliciesStatsResponse = {
  accessPolicyStats?: AccessPolicyStats;
  securityPolicyStats?: SecurityPolicyStats;
  securityConfigStats?: SecurityConfigStats;
  lifecyclePolicyStats?: LifecyclePolicyStats;
  /**
   * The total number of OpenSearch Serverless security policies and configurations in your account.
   */
  totalPolicyCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPoliciesStatsResponseSchema: Schema<GetPoliciesStatsResponse> =
  s.object<GetPoliciesStatsResponse>(
    {
      accessPolicyStats: s.optional(s.lazy(() => accessPolicyStatsSchema)),
      securityPolicyStats: s.optional(s.lazy(() => securityPolicyStatsSchema)),
      securityConfigStats: s.optional(s.lazy(() => securityConfigStatsSchema)),
      lifecyclePolicyStats: s.optional(s.lazy(() => lifecyclePolicyStatsSchema)),
      totalPolicyCount: s.optional(s.int()),
      _keysMap: {
        accessPolicyStats: "AccessPolicyStats",
        securityPolicyStats: "SecurityPolicyStats",
        securityConfigStats: "SecurityConfigStats",
        lifecyclePolicyStats: "LifecyclePolicyStats",
        totalPolicyCount: "TotalPolicyCount",
      },
    },
    { additionalProperties: s.json() },
  );
