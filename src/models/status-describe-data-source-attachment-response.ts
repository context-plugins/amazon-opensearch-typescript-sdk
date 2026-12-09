import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data source attachment. Valid values are PENDING, ATTACHED, and FAILED. */
export const StatusDescribeDataSourceAttachmentResponse = {
  Pending: "PENDING",
  Attached: "ATTACHED",
  Failed: "FAILED",
} as const;
export type StatusDescribeDataSourceAttachmentResponse =
  | (typeof StatusDescribeDataSourceAttachmentResponse)[keyof typeof StatusDescribeDataSourceAttachmentResponse]
  | (string & {});

export const statusDescribeDataSourceAttachmentResponseSchema: EnumSchema<StatusDescribeDataSourceAttachmentResponse> =
  s.enumOf<StatusDescribeDataSourceAttachmentResponse>(StatusDescribeDataSourceAttachmentResponse);
