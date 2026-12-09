import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLifecyclePolicy = {
  OpenSearchServerlessDeleteLifecyclePolicy: "OpenSearchServerless.DeleteLifecyclePolicy",
} as const;
export type XAmzTargetDeleteLifecyclePolicy =
  | (typeof XAmzTargetDeleteLifecyclePolicy)[keyof typeof XAmzTargetDeleteLifecyclePolicy]
  | (string & {});

export const xAmzTargetDeleteLifecyclePolicySchema: EnumSchema<XAmzTargetDeleteLifecyclePolicy> =
  s.enumOf<XAmzTargetDeleteLifecyclePolicy>(XAmzTargetDeleteLifecyclePolicy);
