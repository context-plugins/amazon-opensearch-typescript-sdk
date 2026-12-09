import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi = {
  OpenSearchServerlessBatchGetLifecyclePolicy: "OpenSearchServerless.BatchGetLifecyclePolicy",
} as const;
export type XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi =
  | (typeof XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi)[keyof typeof XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi]
  | (string & {});

export const xAmzTargetAmazonOpenSearchServiceLifecyclePolicyApiSchema: EnumSchema<XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi> =
  s.enumOf<XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi>(
    XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi,
  );
