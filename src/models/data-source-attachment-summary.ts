import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDataSourceAttachmentSummarySchema,
  type StatusDataSourceAttachmentSummary,
} from "./status-data-source-attachment-summary.js";

export type DataSourceAttachmentSummary = {
  /** The unique identifier assigned to the data source attachment. */
  attachmentId?: string;
  dataSourceArn?: string;
  /**
   * The current status of the data source attachment. Valid values are PENDING, ATTACHED, and
   * FAILED.
   */
  status?: StatusDataSourceAttachmentSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceAttachmentSummarySchema: Schema<DataSourceAttachmentSummary> =
  s.object<DataSourceAttachmentSummary>(
    {
      attachmentId: s.optional(s.string()),
      dataSourceArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusDataSourceAttachmentSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
