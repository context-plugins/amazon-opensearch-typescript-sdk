import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the data source attachment. Valid values are PENDING (waiting for resources to
 * become active), ATTACHED (successfully attached), and FAILED (attachment timed out or encountered
 * a non-retryable error).
 */
export const StatusAmazonOpenSearchServiceOperationsApi = {
  Pending: "PENDING",
  Attached: "ATTACHED",
  Failed: "FAILED",
} as const;
export type StatusAmazonOpenSearchServiceOperationsApi =
  | (typeof StatusAmazonOpenSearchServiceOperationsApi)[keyof typeof StatusAmazonOpenSearchServiceOperationsApi]
  | (string & {});

export const statusAmazonOpenSearchServiceOperationsApiSchema: EnumSchema<StatusAmazonOpenSearchServiceOperationsApi> =
  s.enumOf<StatusAmazonOpenSearchServiceOperationsApi>(StatusAmazonOpenSearchServiceOperationsApi);
