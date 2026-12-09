import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAccessPolicy = {
  OpenSearchServerlessGetAccessPolicy: "OpenSearchServerless.GetAccessPolicy",
} as const;
export type XAmzTargetGetAccessPolicy =
  | (typeof XAmzTargetGetAccessPolicy)[keyof typeof XAmzTargetGetAccessPolicy]
  | (string & {});

export const xAmzTargetGetAccessPolicySchema: EnumSchema<XAmzTargetGetAccessPolicy> =
  s.enumOf<XAmzTargetGetAccessPolicy>(XAmzTargetGetAccessPolicy);
