import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonOpenSearchServiceCollectionGroupApi = {
  OpenSearchServerlessBatchGetCollectionGroup: "OpenSearchServerless.BatchGetCollectionGroup",
} as const;
export type XAmzTargetAmazonOpenSearchServiceCollectionGroupApi =
  | (typeof XAmzTargetAmazonOpenSearchServiceCollectionGroupApi)[keyof typeof XAmzTargetAmazonOpenSearchServiceCollectionGroupApi]
  | (string & {});

export const xAmzTargetAmazonOpenSearchServiceCollectionGroupApiSchema: EnumSchema<XAmzTargetAmazonOpenSearchServiceCollectionGroupApi> =
  s.enumOf<XAmzTargetAmazonOpenSearchServiceCollectionGroupApi>(
    XAmzTargetAmazonOpenSearchServiceCollectionGroupApi,
  );
