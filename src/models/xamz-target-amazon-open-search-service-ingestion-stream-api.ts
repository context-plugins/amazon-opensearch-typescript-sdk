import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonOpenSearchServiceIngestionStreamApi = {
  OpenSearchServerlessCreateIngestionStream: "OpenSearchServerless.CreateIngestionStream",
} as const;
export type XAmzTargetAmazonOpenSearchServiceIngestionStreamApi =
  | (typeof XAmzTargetAmazonOpenSearchServiceIngestionStreamApi)[keyof typeof XAmzTargetAmazonOpenSearchServiceIngestionStreamApi]
  | (string & {});

export const xAmzTargetAmazonOpenSearchServiceIngestionStreamApiSchema: EnumSchema<XAmzTargetAmazonOpenSearchServiceIngestionStreamApi> =
  s.enumOf<XAmzTargetAmazonOpenSearchServiceIngestionStreamApi>(
    XAmzTargetAmazonOpenSearchServiceIngestionStreamApi,
  );
