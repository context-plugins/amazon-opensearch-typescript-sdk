import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCollection = {
  OpenSearchServerlessDeleteCollection: "OpenSearchServerless.DeleteCollection",
} as const;
export type XAmzTargetDeleteCollection =
  | (typeof XAmzTargetDeleteCollection)[keyof typeof XAmzTargetDeleteCollection]
  | (string & {});

export const xAmzTargetDeleteCollectionSchema: EnumSchema<XAmzTargetDeleteCollection> =
  s.enumOf<XAmzTargetDeleteCollection>(XAmzTargetDeleteCollection);
