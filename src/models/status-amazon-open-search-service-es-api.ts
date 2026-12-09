import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall status of the domain configuration change. */
export const StatusAmazonOpenSearchServiceEsApi = {
  Pending: "PENDING",
  Processing: "PROCESSING",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusAmazonOpenSearchServiceEsApi =
  | (typeof StatusAmazonOpenSearchServiceEsApi)[keyof typeof StatusAmazonOpenSearchServiceEsApi]
  | (string & {});

export const statusAmazonOpenSearchServiceEsApiSchema: EnumSchema<StatusAmazonOpenSearchServiceEsApi> =
  s.enumOf<StatusAmazonOpenSearchServiceEsApi>(StatusAmazonOpenSearchServiceEsApi);
