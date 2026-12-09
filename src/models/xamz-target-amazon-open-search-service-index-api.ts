import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonOpenSearchServiceIndexApi = {
  OpenSearchServerlessCreateIndex: "OpenSearchServerless.CreateIndex",
} as const;
export type XAmzTargetAmazonOpenSearchServiceIndexApi =
  | (typeof XAmzTargetAmazonOpenSearchServiceIndexApi)[keyof typeof XAmzTargetAmazonOpenSearchServiceIndexApi]
  | (string & {});

export const xAmzTargetAmazonOpenSearchServiceIndexApiSchema: EnumSchema<XAmzTargetAmazonOpenSearchServiceIndexApi> =
  s.enumOf<XAmzTargetAmazonOpenSearchServiceIndexApi>(XAmzTargetAmazonOpenSearchServiceIndexApi);
