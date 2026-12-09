import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCollectionGroup = {
  OpenSearchServerlessDeleteCollectionGroup: "OpenSearchServerless.DeleteCollectionGroup",
} as const;
export type XAmzTargetDeleteCollectionGroup =
  | (typeof XAmzTargetDeleteCollectionGroup)[keyof typeof XAmzTargetDeleteCollectionGroup]
  | (string & {});

export const xAmzTargetDeleteCollectionGroupSchema: EnumSchema<XAmzTargetDeleteCollectionGroup> =
  s.enumOf<XAmzTargetDeleteCollectionGroup>(XAmzTargetDeleteCollectionGroup);
