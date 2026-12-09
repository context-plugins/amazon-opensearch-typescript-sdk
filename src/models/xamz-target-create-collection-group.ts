import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCollectionGroup = {
  OpenSearchServerlessCreateCollectionGroup: "OpenSearchServerless.CreateCollectionGroup",
} as const;
export type XAmzTargetCreateCollectionGroup =
  | (typeof XAmzTargetCreateCollectionGroup)[keyof typeof XAmzTargetCreateCollectionGroup]
  | (string & {});

export const xAmzTargetCreateCollectionGroupSchema: EnumSchema<XAmzTargetCreateCollectionGroup> =
  s.enumOf<XAmzTargetCreateCollectionGroup>(XAmzTargetCreateCollectionGroup);
