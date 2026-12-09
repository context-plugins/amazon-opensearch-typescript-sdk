import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTagResource = {
  OpenSearchServerlessTagResource: "OpenSearchServerless.TagResource",
} as const;
export type XAmzTargetTagResource =
  | (typeof XAmzTargetTagResource)[keyof typeof XAmzTargetTagResource]
  | (string & {});

export const xAmzTargetTagResourceSchema: EnumSchema<XAmzTargetTagResource> =
  s.enumOf<XAmzTargetTagResource>(XAmzTargetTagResource);
