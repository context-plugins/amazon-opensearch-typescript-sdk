import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonOpenSearchServiceSecurityConfigApi = {
  OpenSearchServerlessCreateSecurityConfig: "OpenSearchServerless.CreateSecurityConfig",
} as const;
export type XAmzTargetAmazonOpenSearchServiceSecurityConfigApi =
  | (typeof XAmzTargetAmazonOpenSearchServiceSecurityConfigApi)[keyof typeof XAmzTargetAmazonOpenSearchServiceSecurityConfigApi]
  | (string & {});

export const xAmzTargetAmazonOpenSearchServiceSecurityConfigApiSchema: EnumSchema<XAmzTargetAmazonOpenSearchServiceSecurityConfigApi> =
  s.enumOf<XAmzTargetAmazonOpenSearchServiceSecurityConfigApi>(
    XAmzTargetAmazonOpenSearchServiceSecurityConfigApi,
  );
