import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateSecurityPolicy = {
  OpenSearchServerlessUpdateSecurityPolicy: "OpenSearchServerless.UpdateSecurityPolicy",
} as const;
export type XAmzTargetUpdateSecurityPolicy =
  | (typeof XAmzTargetUpdateSecurityPolicy)[keyof typeof XAmzTargetUpdateSecurityPolicy]
  | (string & {});

export const xAmzTargetUpdateSecurityPolicySchema: EnumSchema<XAmzTargetUpdateSecurityPolicy> =
  s.enumOf<XAmzTargetUpdateSecurityPolicy>(XAmzTargetUpdateSecurityPolicy);
