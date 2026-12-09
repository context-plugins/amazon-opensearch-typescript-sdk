import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAccessPolicy = {
  OpenSearchServerlessUpdateAccessPolicy: "OpenSearchServerless.UpdateAccessPolicy",
} as const;
export type XAmzTargetUpdateAccessPolicy =
  | (typeof XAmzTargetUpdateAccessPolicy)[keyof typeof XAmzTargetUpdateAccessPolicy]
  | (string & {});

export const xAmzTargetUpdateAccessPolicySchema: EnumSchema<XAmzTargetUpdateAccessPolicy> =
  s.enumOf<XAmzTargetUpdateAccessPolicy>(XAmzTargetUpdateAccessPolicy);
