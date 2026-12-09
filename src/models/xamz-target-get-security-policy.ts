import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSecurityPolicy = {
  OpenSearchServerlessGetSecurityPolicy: "OpenSearchServerless.GetSecurityPolicy",
} as const;
export type XAmzTargetGetSecurityPolicy =
  | (typeof XAmzTargetGetSecurityPolicy)[keyof typeof XAmzTargetGetSecurityPolicy]
  | (string & {});

export const xAmzTargetGetSecurityPolicySchema: EnumSchema<XAmzTargetGetSecurityPolicy> =
  s.enumOf<XAmzTargetGetSecurityPolicy>(XAmzTargetGetSecurityPolicy);
