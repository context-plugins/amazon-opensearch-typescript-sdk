import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bufferOptionsSchema, type BufferOptions } from "./buffer-options.js";
import { logPublishingOptionsSchema, type LogPublishingOptions } from "./log-publishing-options.js";
import {
  osisEncryptionAtRestOptionsSchema,
  type OsisEncryptionAtRestOptions,
} from "./osis-encryption-at-rest-options.js";
import { osisTagSchema, type OsisTag } from "./osis-tag.js";
import { osisVpcEndpointSchema, type OsisVpcEndpoint } from "./osis-vpc-endpoint.js";
import { pipelineDestinationSchema, type PipelineDestination } from "./pipeline-destination.js";
import { pipelineStatusReasonSchema, type PipelineStatusReason } from "./pipeline-status-reason.js";
import { serviceVpcEndpointSchema, type ServiceVpcEndpoint } from "./service-vpc-endpoint.js";
import { statusCreatingUpdatingSchema, type StatusCreatingUpdating } from "./status-creating-updating.js";

export type Pipeline = {
  /** The name of the pipeline. */
  pipelineName?: string;
  /** The Amazon Resource Name (ARN) of the pipeline. */
  pipelineArn?: string;
  /** The minimum pipeline capacity, in Ingestion Compute Units (ICUs). */
  minUnits?: number;
  /** The maximum pipeline capacity, in Ingestion Compute Units (ICUs). */
  maxUnits?: number;
  /** The current status of the pipeline. */
  status?: StatusCreatingUpdating;
  statusReason?: PipelineStatusReason;
  /** The Data Prepper pipeline configuration in YAML format. */
  pipelineConfigurationBody?: string;
  /** The date and time when the pipeline was created. */
  createdAt?: Date;
  /** The date and time when the pipeline was last updated. */
  lastUpdatedAt?: Date;
  /** The ingestion endpoints for the pipeline, which you can send data to. */
  ingestEndpointUrls?: string[];
  logPublishingOptions?: LogPublishingOptions;
  /** The VPC interface endpoints that have access to the pipeline. */
  vpcEndpoints?: OsisVpcEndpoint[];
  bufferOptions?: BufferOptions;
  encryptionAtRestOptions?: OsisEncryptionAtRestOptions;
  /** The VPC endpoint service name for the pipeline. */
  vpcEndpointService?: string;
  /**
   * A list of VPC endpoints that OpenSearch Ingestion has created to other Amazon Web Services
   * services.
   */
  serviceVpcEndpoints?: ServiceVpcEndpoint[];
  /** Destinations to which the pipeline writes data. */
  destinations?: PipelineDestination[];
  /** A list of tags associated with the given pipeline. */
  tags?: OsisTag[];
  /**
   * The Amazon Resource Name (ARN) of the IAM role that the pipeline uses to access AWS resources.
   */
  pipelineRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineSchema: Schema<Pipeline> = s.object<Pipeline>(
  {
    pipelineName: s.optional(s.string()),
    pipelineArn: s.optional(s.string()),
    minUnits: s.optional(s.int()),
    maxUnits: s.optional(s.int()),
    status: s.optional(s.lazy(() => statusCreatingUpdatingSchema)),
    statusReason: s.optional(s.lazy(() => pipelineStatusReasonSchema)),
    pipelineConfigurationBody: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    ingestEndpointUrls: s.optional(s.array(s.string())),
    logPublishingOptions: s.optional(s.lazy(() => logPublishingOptionsSchema)),
    vpcEndpoints: s.optional(s.array(s.lazy(() => osisVpcEndpointSchema))),
    bufferOptions: s.optional(s.lazy(() => bufferOptionsSchema)),
    encryptionAtRestOptions: s.optional(s.lazy(() => osisEncryptionAtRestOptionsSchema)),
    vpcEndpointService: s.optional(s.string()),
    serviceVpcEndpoints: s.optional(s.array(s.lazy(() => serviceVpcEndpointSchema))),
    destinations: s.optional(s.array(s.lazy(() => pipelineDestinationSchema))),
    tags: s.optional(s.array(s.lazy(() => osisTagSchema))),
    pipelineRoleArn: s.optional(s.string()),
    _keysMap: {
      pipelineName: "PipelineName",
      pipelineArn: "PipelineArn",
      minUnits: "MinUnits",
      maxUnits: "MaxUnits",
      status: "Status",
      statusReason: "StatusReason",
      pipelineConfigurationBody: "PipelineConfigurationBody",
      createdAt: "CreatedAt",
      lastUpdatedAt: "LastUpdatedAt",
      ingestEndpointUrls: "IngestEndpointUrls",
      logPublishingOptions: "LogPublishingOptions",
      vpcEndpoints: "VpcEndpoints",
      bufferOptions: "BufferOptions",
      encryptionAtRestOptions: "EncryptionAtRestOptions",
      vpcEndpointService: "VpcEndpointService",
      serviceVpcEndpoints: "ServiceVpcEndpoints",
      destinations: "Destinations",
      tags: "Tags",
      pipelineRoleArn: "PipelineRoleArn",
    },
  },
  { additionalProperties: s.json() },
);
