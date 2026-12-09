import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceAttachmentSummarySchema,
  type DataSourceAttachmentSummary,
} from "./data-source-attachment-summary.js";

export type ListDataSourceAttachmentsResponse = {
  /** A list of data source attachment summaries for the specified application. */
  attachments?: DataSourceAttachmentSummary[];
  /** The pagination token to use in a subsequent call to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSourceAttachmentsResponseSchema: Schema<ListDataSourceAttachmentsResponse> =
  s.object<ListDataSourceAttachmentsResponse>(
    {
      attachments: s.optional(s.array(s.lazy(() => dataSourceAttachmentSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
