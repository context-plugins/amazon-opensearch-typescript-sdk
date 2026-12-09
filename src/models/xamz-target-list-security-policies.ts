import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSecurityPolicies = {
  OpenSearchServerlessListSecurityPolicies: "OpenSearchServerless.ListSecurityPolicies",
} as const;
export type XAmzTargetListSecurityPolicies =
  | (typeof XAmzTargetListSecurityPolicies)[keyof typeof XAmzTargetListSecurityPolicies]
  | (string & {});

export const xAmzTargetListSecurityPoliciesSchema: EnumSchema<XAmzTargetListSecurityPolicies> =
  s.enumOf<XAmzTargetListSecurityPolicies>(XAmzTargetListSecurityPolicies);
