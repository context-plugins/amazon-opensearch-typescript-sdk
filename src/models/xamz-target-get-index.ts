import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetIndex = {
  OpenSearchServerlessGetIndex: "OpenSearchServerless.GetIndex",
} as const;
export type XAmzTargetGetIndex = (typeof XAmzTargetGetIndex)[keyof typeof XAmzTargetGetIndex] | (string & {});

export const xAmzTargetGetIndexSchema: EnumSchema<XAmzTargetGetIndex> =
  s.enumOf<XAmzTargetGetIndex>(XAmzTargetGetIndex);
