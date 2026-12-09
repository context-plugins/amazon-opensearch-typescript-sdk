import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall status of the pipeline configuration change. */
export const StatusAmazonOpenSearchServiceOsisApi = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusAmazonOpenSearchServiceOsisApi =
  | (typeof StatusAmazonOpenSearchServiceOsisApi)[keyof typeof StatusAmazonOpenSearchServiceOsisApi]
  | (string & {});

export const statusAmazonOpenSearchServiceOsisApiSchema: EnumSchema<StatusAmazonOpenSearchServiceOsisApi> =
  s.enumOf<StatusAmazonOpenSearchServiceOsisApi>(StatusAmazonOpenSearchServiceOsisApi);
