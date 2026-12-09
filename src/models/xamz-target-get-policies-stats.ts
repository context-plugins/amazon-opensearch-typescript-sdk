import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPoliciesStats = {
  OpenSearchServerlessGetPoliciesStats: "OpenSearchServerless.GetPoliciesStats",
} as const;
export type XAmzTargetGetPoliciesStats =
  | (typeof XAmzTargetGetPoliciesStats)[keyof typeof XAmzTargetGetPoliciesStats]
  | (string & {});

export const xAmzTargetGetPoliciesStatsSchema: EnumSchema<XAmzTargetGetPoliciesStats> =
  s.enumOf<XAmzTargetGetPoliciesStats>(XAmzTargetGetPoliciesStats);
