import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCollection = {
  OpenSearchServerlessCreateCollection: "OpenSearchServerless.CreateCollection",
} as const;
export type XAmzTargetCreateCollection =
  | (typeof XAmzTargetCreateCollection)[keyof typeof XAmzTargetCreateCollection]
  | (string & {});

export const xAmzTargetCreateCollectionSchema: EnumSchema<XAmzTargetCreateCollection> =
  s.enumOf<XAmzTargetCreateCollection>(XAmzTargetCreateCollection);
