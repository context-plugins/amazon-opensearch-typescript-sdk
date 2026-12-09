import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi = {
  OpenSearchServerlessCreateSecurityPolicy: "OpenSearchServerless.CreateSecurityPolicy",
} as const;
export type XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi =
  | (typeof XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi)[keyof typeof XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi]
  | (string & {});

export const xAmzTargetAmazonOpenSearchServiceSecurityPolicyApiSchema: EnumSchema<XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi> =
  s.enumOf<XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi>(
    XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi,
  );
