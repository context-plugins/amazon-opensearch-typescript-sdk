import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of your service software update. */
export const UpdateStatusAmazonOpenSearchServiceOpenSearchApi = {
  PendingUpdate: "PENDING_UPDATE",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  NotEligible: "NOT_ELIGIBLE",
  Eligible: "ELIGIBLE",
} as const;
export type UpdateStatusAmazonOpenSearchServiceOpenSearchApi =
  | (typeof UpdateStatusAmazonOpenSearchServiceOpenSearchApi)[keyof typeof UpdateStatusAmazonOpenSearchServiceOpenSearchApi]
  | (string & {});

export const updateStatusAmazonOpenSearchServiceOpenSearchApiSchema: EnumSchema<UpdateStatusAmazonOpenSearchServiceOpenSearchApi> =
  s.enumOf<UpdateStatusAmazonOpenSearchServiceOpenSearchApi>(
    UpdateStatusAmazonOpenSearchServiceOpenSearchApi,
  );
