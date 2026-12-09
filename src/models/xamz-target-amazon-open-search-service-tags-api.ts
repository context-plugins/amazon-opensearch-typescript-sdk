import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonOpenSearchServiceTagsApi = {
  OpenSearchServerlessListTagsForResource: "OpenSearchServerless.ListTagsForResource",
} as const;
export type XAmzTargetAmazonOpenSearchServiceTagsApi =
  | (typeof XAmzTargetAmazonOpenSearchServiceTagsApi)[keyof typeof XAmzTargetAmazonOpenSearchServiceTagsApi]
  | (string & {});

export const xAmzTargetAmazonOpenSearchServiceTagsApiSchema: EnumSchema<XAmzTargetAmazonOpenSearchServiceTagsApi> =
  s.enumOf<XAmzTargetAmazonOpenSearchServiceTagsApi>(XAmzTargetAmazonOpenSearchServiceTagsApi);
