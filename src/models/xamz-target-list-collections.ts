import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCollections = {
  OpenSearchServerlessListCollections: "OpenSearchServerless.ListCollections",
} as const;
export type XAmzTargetListCollections =
  | (typeof XAmzTargetListCollections)[keyof typeof XAmzTargetListCollections]
  | (string & {});

export const xAmzTargetListCollectionsSchema: EnumSchema<XAmzTargetListCollections> =
  s.enumOf<XAmzTargetListCollections>(XAmzTargetListCollections);
