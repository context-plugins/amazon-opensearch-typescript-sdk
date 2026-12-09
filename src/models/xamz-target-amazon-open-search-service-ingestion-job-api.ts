import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonOpenSearchServiceIngestionJobApi = {
  OpenSearchServerlessCancelIngestionJob: "OpenSearchServerless.CancelIngestionJob",
} as const;
export type XAmzTargetAmazonOpenSearchServiceIngestionJobApi =
  | (typeof XAmzTargetAmazonOpenSearchServiceIngestionJobApi)[keyof typeof XAmzTargetAmazonOpenSearchServiceIngestionJobApi]
  | (string & {});

export const xAmzTargetAmazonOpenSearchServiceIngestionJobApiSchema: EnumSchema<XAmzTargetAmazonOpenSearchServiceIngestionJobApi> =
  s.enumOf<XAmzTargetAmazonOpenSearchServiceIngestionJobApi>(
    XAmzTargetAmazonOpenSearchServiceIngestionJobApi,
  );
