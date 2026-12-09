import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateLifecyclePolicy = {
  OpenSearchServerlessCreateLifecyclePolicy: "OpenSearchServerless.CreateLifecyclePolicy",
} as const;
export type XAmzTargetCreateLifecyclePolicy =
  | (typeof XAmzTargetCreateLifecyclePolicy)[keyof typeof XAmzTargetCreateLifecyclePolicy]
  | (string & {});

export const xAmzTargetCreateLifecyclePolicySchema: EnumSchema<XAmzTargetCreateLifecyclePolicy> =
  s.enumOf<XAmzTargetCreateLifecyclePolicy>(XAmzTargetCreateLifecyclePolicy);
