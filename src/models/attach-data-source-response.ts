import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonOpenSearchServiceOperationsApiSchema,
  type StatusAmazonOpenSearchServiceOperationsApi,
} from "./status-amazon-open-search-service-operations-api.js";

export type AttachDataSourceResponse = {
  /** The unique identifier assigned to the data source attachment. */
  attachmentId?: string;
  /** The unique identifier of the OpenSearch application. */
  id?: string;
  arn?: string;
  dataSourceArn?: string;
  /**
   * The status of the data source attachment. Valid values are PENDING (waiting for resources to
   * become active), ATTACHED (successfully attached), and FAILED (attachment timed out or
   * encountered a non-retryable error).
   */
  status?: StatusAmazonOpenSearchServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachDataSourceResponseSchema: Schema<AttachDataSourceResponse> =
  s.object<AttachDataSourceResponse>(
    {
      attachmentId: s.optional(s.string()),
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      dataSourceArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonOpenSearchServiceOperationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
