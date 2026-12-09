import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteSecurityPolicy = {
  OpenSearchServerlessDeleteSecurityPolicy: "OpenSearchServerless.DeleteSecurityPolicy",
} as const;
export type XAmzTargetDeleteSecurityPolicy =
  | (typeof XAmzTargetDeleteSecurityPolicy)[keyof typeof XAmzTargetDeleteSecurityPolicy]
  | (string & {});

export const xAmzTargetDeleteSecurityPolicySchema: EnumSchema<XAmzTargetDeleteSecurityPolicy> =
  s.enumOf<XAmzTargetDeleteSecurityPolicy>(XAmzTargetDeleteSecurityPolicy);
