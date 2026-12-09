import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of an OpenSearch application. Possible values: CREATING, UPDATING, DELETING,
 * FAILED, ACTIVE, and DELETED.
 */
export const StatusAmazonOpenSearchServiceOpenSearchApi = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  Failed: "FAILED",
} as const;
export type StatusAmazonOpenSearchServiceOpenSearchApi =
  | (typeof StatusAmazonOpenSearchServiceOpenSearchApi)[keyof typeof StatusAmazonOpenSearchServiceOpenSearchApi]
  | (string & {});

export const statusAmazonOpenSearchServiceOpenSearchApiSchema: EnumSchema<StatusAmazonOpenSearchServiceOpenSearchApi> =
  s.enumOf<StatusAmazonOpenSearchServiceOpenSearchApi>(StatusAmazonOpenSearchServiceOpenSearchApi);
