import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDescribeDataSourceAttachmentResponseSchema,
  type StatusDescribeDataSourceAttachmentResponse,
} from "./status-describe-data-source-attachment-response.js";

export type DescribeDataSourceAttachmentResponse = {
  /** The unique identifier assigned to the data source attachment. */
  attachmentId?: string;
  /** The unique identifier of the OpenSearch application. */
  id?: string;
  arn?: string;
  dataSourceArn?: string;
  /** The status of the data source attachment. Valid values are PENDING, ATTACHED, and FAILED. */
  status?: StatusDescribeDataSourceAttachmentResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDataSourceAttachmentResponseSchema: Schema<DescribeDataSourceAttachmentResponse> =
  s.object<DescribeDataSourceAttachmentResponse>(
    {
      attachmentId: s.optional(s.string()),
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      dataSourceArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusDescribeDataSourceAttachmentResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
