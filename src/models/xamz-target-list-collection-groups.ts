import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCollectionGroups = {
  OpenSearchServerlessListCollectionGroups: "OpenSearchServerless.ListCollectionGroups",
} as const;
export type XAmzTargetListCollectionGroups =
  | (typeof XAmzTargetListCollectionGroups)[keyof typeof XAmzTargetListCollectionGroups]
  | (string & {});

export const xAmzTargetListCollectionGroupsSchema: EnumSchema<XAmzTargetListCollectionGroups> =
  s.enumOf<XAmzTargetListCollectionGroups>(XAmzTargetListCollectionGroups);
