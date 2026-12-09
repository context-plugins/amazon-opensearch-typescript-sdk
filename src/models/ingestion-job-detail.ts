import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionAlertSchema, type IngestionAlert } from "./ingestion-alert.js";
import { ingestionFailureReasonSchema, type IngestionFailureReason } from "./ingestion-failure-reason.js";
import { ingestionJobSourceSchema, type IngestionJobSource } from "./ingestion-job-source.js";
import { ingestionStatisticsSchema, type IngestionStatistics } from "./ingestion-statistics.js";

export type IngestionJobDetail = {
  /** The unique identifier of the ingestion job. */
  ingestionJobId?: string;
  /** The Amazon Resource Name (ARN) of the ingestion job. */
  arn?: string;
  /** The unique identifier of the collection that the ingestion job belongs to. */
  collectionId?: string;
  /** The name of the ingestion job. */
  ingestionJobName?: string;
  /** The name of the index that documents are ingested into. */
  indexName?: string;
  /** The name of the index where documents that fail to be ingested are recorded. */
  failureIndexName?: string;
  source?: IngestionJobSource;
  /**
   * The current lifecycle status of the ingestion job. For example, CREATING, ACTIVE, COMPLETED, or
   * CANCELLED.
   */
  status?: string;
  /**
   * The current processing state of the ingestion job. For example, SCANNING,
   * INGESTION_IN_PROGRESS, or INGESTION_COMPLETE.
   */
  state?: string;
  statistics?: IngestionStatistics;
  /** The revision number of the ingestion job. */
  revision?: number;
  /** The date and time when the ingestion job was created. */
  createdAt?: string;
  /** The date and time when the ingestion job was last updated. */
  updatedAt?: string;
  /** The reasons that the ingestion job reached a terminal failure state, if applicable. */
  failureReasons?: IngestionFailureReason[];
  /**
   * Active alerts about operational issues that currently affect the ingestion job. Alerts are
   * cleared when the issue is resolved.
   */
  activeAlerts?: IngestionAlert[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionJobDetailSchema: Schema<IngestionJobDetail> = s.object<IngestionJobDetail>(
  {
    ingestionJobId: s.optional(s.string()),
    arn: s.optional(s.string()),
    collectionId: s.optional(s.string()),
    ingestionJobName: s.optional(s.string()),
    indexName: s.optional(s.string()),
    failureIndexName: s.optional(s.string()),
    source: s.optional(s.lazy(() => ingestionJobSourceSchema)),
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
