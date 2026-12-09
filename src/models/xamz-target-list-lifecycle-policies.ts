import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLifecyclePolicies = {
  OpenSearchServerlessListLifecyclePolicies: "OpenSearchServerless.ListLifecyclePolicies",
} as const;
export type XAmzTargetListLifecyclePolicies =
  | (typeof XAmzTargetListLifecyclePolicies)[keyof typeof XAmzTargetListLifecyclePolicies]
  | (string & {});

export const xAmzTargetListLifecyclePoliciesSchema: EnumSchema<XAmzTargetListLifecyclePolicies> =
  s.enumOf<XAmzTargetListLifecyclePolicies>(XAmzTargetListLifecyclePolicies);
