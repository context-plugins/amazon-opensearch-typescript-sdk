import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLifecyclePolicy = {
  OpenSearchServerlessUpdateLifecyclePolicy: "OpenSearchServerless.UpdateLifecyclePolicy",
} as const;
export type XAmzTargetUpdateLifecyclePolicy =
  | (typeof XAmzTargetUpdateLifecyclePolicy)[keyof typeof XAmzTargetUpdateLifecyclePolicy]
  | (string & {});

export const xAmzTargetUpdateLifecyclePolicySchema: EnumSchema<XAmzTargetUpdateLifecyclePolicy> =
  s.enumOf<XAmzTargetUpdateLifecyclePolicy>(XAmzTargetUpdateLifecyclePolicy);
