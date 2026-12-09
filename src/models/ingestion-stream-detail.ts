import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionAlertSchema, type IngestionAlert } from "./ingestion-alert.js";
import { ingestionFailureReasonSchema, type IngestionFailureReason } from "./ingestion-failure-reason.js";
import { ingestionStatisticsSchema, type IngestionStatistics } from "./ingestion-statistics.js";
import { ingestionStreamSourceSchema, type IngestionStreamSource } from "./ingestion-stream-source.js";

export type IngestionStreamDetail = {
  /** The unique identifier of the ingestion stream. */
  ingestionStreamId?: string;
  /** The Amazon Resource Name (ARN) of the ingestion stream. */
  arn?: string;
  /** The unique identifier of the collection that the ingestion stream belongs to. */
  collectionId?: string;
  /** The name of the ingestion stream. */
  ingestionStreamName?: string;
  /** The name of the index that documents are ingested into. */
  indexName?: string;
  /** The name of the index where documents that fail to be ingested are recorded. */
  failureIndexName?: string;
  source?: IngestionStreamSource;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that OpenSearch Serverless assumes to read data
   * from the source.
   */
  roleArn?: string;
  /**
   * The current lifecycle status of the ingestion stream. For example, CREATING, ACTIVE, or
   * DELETING.
   */
  status?: string;
  /**
   * The current processing state of the ingestion stream. For example, STARTING or
   * INGESTION_IN_PROGRESS.
   */
  state?: string;
  statistics?: IngestionStatistics;
  /** The revision number of the ingestion stream. */
  revision?: number;
  /** The date and time when the ingestion stream was created. */
  createdAt?: string;
  /** The date and time when the ingestion stream was last updated. */
  updatedAt?: string;
  /** The reasons that the ingestion stream reached a terminal failure state, if applicable. */
  failureReasons?: IngestionFailureReason[];
  /**
   * Active alerts about operational issues that currently affect the ingestion stream. Alerts are
   * cleared when the issue is resolved.
   */
  activeAlerts?: IngestionAlert[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionStreamDetailSchema: Schema<IngestionStreamDetail> = s.object<IngestionStreamDetail>(
  {
    ingestionStreamId: s.optional(s.string()),
    arn: s.optional(s.string()),
    collectionId: s.optional(s.string()),
    ingestionStreamName: s.optional(s.string()),
    indexName: s.optional(s.string()),
    failureIndexName: s.optional(s.string()),
    source: s.optional(s.lazy(() => ingestionStreamSourceSchema)),
    roleArn: s.optional(s.string()),
    status: s.optional(s.string()),
    state: s.optional(s.string()),
    statistics: s.optional(s.lazy(() => ingestionStatisticsSchema)),
    revision: s.optional(s.int()),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
    failureReasons: s.optional(s.array(s.lazy(() => ingestionFailureReasonSchema))),
    activeAlerts: s.optional(s.array(s.lazy(() => ingestionAlertSchema))),
  },
  { additionalProperties: s.json() },
);
