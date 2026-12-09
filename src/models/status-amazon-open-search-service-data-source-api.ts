import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data source. */
export const StatusAmazonOpenSearchServiceDataSourceApi = {
  Active: "ACTIVE",
  Disabled: "DISABLED",
} as const;
export type StatusAmazonOpenSearchServiceDataSourceApi =
  | (typeof StatusAmazonOpenSearchServiceDataSourceApi)[keyof typeof StatusAmazonOpenSearchServiceDataSourceApi]
  | (string & {});

export const statusAmazonOpenSearchServiceDataSourceApiSchema: EnumSchema<StatusAmazonOpenSearchServiceDataSourceApi> =
  s.enumOf<StatusAmazonOpenSearchServiceDataSourceApi>(StatusAmazonOpenSearchServiceDataSourceApi);
