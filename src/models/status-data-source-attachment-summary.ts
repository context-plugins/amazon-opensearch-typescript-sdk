import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the data source attachment. Valid values are PENDING, ATTACHED, and FAILED.
 */
export const StatusDataSourceAttachmentSummary = {
  Pending: "PENDING",
  Attached: "ATTACHED",
  Failed: "FAILED",
} as const;
export type StatusDataSourceAttachmentSummary =
  | (typeof StatusDataSourceAttachmentSummary)[keyof typeof StatusDataSourceAttachmentSummary]
  | (string & {});

export const statusDataSourceAttachmentSummarySchema: EnumSchema<StatusDataSourceAttachmentSummary> =
  s.enumOf<StatusDataSourceAttachmentSummary>(StatusDataSourceAttachmentSummary);
