import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCollection = {
  OpenSearchServerlessUpdateCollection: "OpenSearchServerless.UpdateCollection",
} as const;
export type XAmzTargetUpdateCollection =
  | (typeof XAmzTargetUpdateCollection)[keyof typeof XAmzTargetUpdateCollection]
  | (string & {});

export const xAmzTargetUpdateCollectionSchema: EnumSchema<XAmzTargetUpdateCollection> =
  s.enumOf<XAmzTargetUpdateCollection>(XAmzTargetUpdateCollection);
