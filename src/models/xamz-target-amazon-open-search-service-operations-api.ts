import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonOpenSearchServiceOperationsApi = {
  OpenSearchServerlessBatchGetEffectiveLifecyclePolicy:
    "OpenSearchServerless.BatchGetEffectiveLifecyclePolicy",
} as const;
export type XAmzTargetAmazonOpenSearchServiceOperationsApi =
  | (typeof XAmzTargetAmazonOpenSearchServiceOperationsApi)[keyof typeof XAmzTargetAmazonOpenSearchServiceOperationsApi]
  | (string & {});

export const xAmzTargetAmazonOpenSearchServiceOperationsApiSchema: EnumSchema<XAmzTargetAmazonOpenSearchServiceOperationsApi> =
  s.enumOf<XAmzTargetAmazonOpenSearchServiceOperationsApi>(XAmzTargetAmazonOpenSearchServiceOperationsApi);
