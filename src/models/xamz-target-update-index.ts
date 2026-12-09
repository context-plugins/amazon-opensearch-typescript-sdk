import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateIndex = {
  OpenSearchServerlessUpdateIndex: "OpenSearchServerless.UpdateIndex",
} as const;
export type XAmzTargetUpdateIndex =
  | (typeof XAmzTargetUpdateIndex)[keyof typeof XAmzTargetUpdateIndex]
  | (string & {});

export const xAmzTargetUpdateIndexSchema: EnumSchema<XAmzTargetUpdateIndex> =
  s.enumOf<XAmzTargetUpdateIndex>(XAmzTargetUpdateIndex);
