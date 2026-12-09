import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCollectionGroup = {
  OpenSearchServerlessUpdateCollectionGroup: "OpenSearchServerless.UpdateCollectionGroup",
} as const;
export type XAmzTargetUpdateCollectionGroup =
  | (typeof XAmzTargetUpdateCollectionGroup)[keyof typeof XAmzTargetUpdateCollectionGroup]
  | (string & {});

export const xAmzTargetUpdateCollectionGroupSchema: EnumSchema<XAmzTargetUpdateCollectionGroup> =
  s.enumOf<XAmzTargetUpdateCollectionGroup>(XAmzTargetUpdateCollectionGroup);
