import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAccessPolicies = {
  OpenSearchServerlessListAccessPolicies: "OpenSearchServerless.ListAccessPolicies",
} as const;
export type XAmzTargetListAccessPolicies =
  | (typeof XAmzTargetListAccessPolicies)[keyof typeof XAmzTargetListAccessPolicies]
  | (string & {});

export const xAmzTargetListAccessPoliciesSchema: EnumSchema<XAmzTargetListAccessPolicies> =
  s.enumOf<XAmzTargetListAccessPolicies>(XAmzTargetListAccessPolicies);
