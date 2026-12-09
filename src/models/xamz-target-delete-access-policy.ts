import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAccessPolicy = {
  OpenSearchServerlessDeleteAccessPolicy: "OpenSearchServerless.DeleteAccessPolicy",
} as const;
export type XAmzTargetDeleteAccessPolicy =
  | (typeof XAmzTargetDeleteAccessPolicy)[keyof typeof XAmzTargetDeleteAccessPolicy]
  | (string & {});

export const xAmzTargetDeleteAccessPolicySchema: EnumSchema<XAmzTargetDeleteAccessPolicy> =
  s.enumOf<XAmzTargetDeleteAccessPolicy>(XAmzTargetDeleteAccessPolicy);
