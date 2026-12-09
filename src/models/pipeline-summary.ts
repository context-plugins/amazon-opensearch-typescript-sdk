import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { osisTagSchema, type OsisTag } from "./osis-tag.js";
import { pipelineDestinationSchema, type PipelineDestination } from "./pipeline-destination.js";
import { pipelineStatusReasonSchema, type PipelineStatusReason } from "./pipeline-status-reason.js";
import { statusCreatingUpdatingSchema, type StatusCreatingUpdating } from "./status-creating-updating.js";

export type PipelineSummary = {
  /** The current status of the pipeline. */
  status?: StatusCreatingUpdating;
  statusReason?: PipelineStatusReason;
  /** The name of the pipeline. */
  pipelineName?: string;
  /** The Amazon Resource Name (ARN) of the pipeline. */
  pipelineArn?: string;
  /** The minimum pipeline capacity, in Ingestion Compute Units (ICUs). */
  minUnits?: number;
  /** The maximum pipeline capacity, in Ingestion Compute Units (ICUs). */
  maxUnits?: number;
  /** The date and time when the pipeline was created. */
  createdAt?: Date;
  /** The date and time when the pipeline was last updated. */
  lastUpdatedAt?: Date;
  /** A list of destinations to which the pipeline writes data. */
  destinations?: PipelineDestination[];
  /** A list of tags associated with the given pipeline. */
  tags?: OsisTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineSummarySchema: Schema<PipelineSummary> = s.object<PipelineSummary>(
  {
    status: s.optional(s.lazy(() => statusCreatingUpdatingSchema)),
    statusReason: s.optional(s.lazy(() => pipelineStatusReasonSchema)),
    pipelineName: s.optional(s.string()),
    pipelineArn: s.optional(s.string()),
    minUnits: s.optional(s.int()),
    maxUnits: s.optional(s.int()),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    destinations: s.optional(s.array(s.lazy(() => pipelineDestinationSchema))),
    tags: s.optional(s.array(s.lazy(() => osisTagSchema))),
    _keysMap: {
      status: "Status",
      statusReason: "StatusReason",
      pipelineName: "PipelineName",
      pipelineArn: "PipelineArn",
      minUnits: "MinUnits",
      maxUnits: "MaxUnits",
      createdAt: "CreatedAt",
      lastUpdatedAt: "LastUpdatedAt",
      destinations: "Destinations",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
