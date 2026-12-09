import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonOpenSearchServiceCollectionApi = {
  OpenSearchServerlessBatchGetCollection: "OpenSearchServerless.BatchGetCollection",
} as const;
export type XAmzTargetAmazonOpenSearchServiceCollectionApi =
  | (typeof XAmzTargetAmazonOpenSearchServiceCollectionApi)[keyof typeof XAmzTargetAmazonOpenSearchServiceCollectionApi]
  | (string & {});

export const xAmzTargetAmazonOpenSearchServiceCollectionApiSchema: EnumSchema<XAmzTargetAmazonOpenSearchServiceCollectionApi> =
  s.enumOf<XAmzTargetAmazonOpenSearchServiceCollectionApi>(XAmzTargetAmazonOpenSearchServiceCollectionApi);
