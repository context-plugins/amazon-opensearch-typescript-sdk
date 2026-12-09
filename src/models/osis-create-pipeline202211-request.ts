import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bufferOptionsSchema, type BufferOptions } from "./buffer-options.js";
import { logPublishingOptionsSchema, type LogPublishingOptions } from "./log-publishing-options.js";
import {
  osisEncryptionAtRestOptionsSchema,
  type OsisEncryptionAtRestOptions,
} from "./osis-encryption-at-rest-options.js";
import { osisTagSchema, type OsisTag } from "./osis-tag.js";
import {
  vpcOptionsAmazonOpenSearchServiceOsisApiSchema,
  type VpcOptionsAmazonOpenSearchServiceOsisApi,
} from "./vpc-options-amazon-open-search-service-osis-api.js";

export type OsisCreatePipeline202211Request = {
  /**
   * The name of the OpenSearch Ingestion pipeline to create. Pipeline names are unique across the
   * pipelines owned by an account within an Amazon Web Services Region.
   */
  pipelineName: string;
  /** The minimum pipeline capacity, in Ingestion Compute Units (ICUs). */
  minUnits: number;
  /** The maximum pipeline capacity, in Ingestion Compute Units (ICUs). */
  maxUnits: number;
  /**
   * The pipeline configuration in YAML format. The command accepts the pipeline configuration as a
   * string or within a .yaml file. If you provide the configuration as a string, each new line must
   * be escaped with \n.
   */
  pipelineConfigurationBody: string;
  logPublishingOptions?: LogPublishingOptions;
  vpcOptions?: VpcOptionsAmazonOpenSearchServiceOsisApi;
  bufferOptions?: BufferOptions;
  encryptionAtRestOptions?: OsisEncryptionAtRestOptions;
  /** List of tags to add to the pipeline upon creation. */
  tags?: OsisTag[];
  /**
   * The Amazon Resource Name (ARN) of the IAM role that grants the pipeline permission to access
   * Amazon Web Services resources.
   */
  pipelineRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisCreatePipeline202211RequestSchema: Schema<OsisCreatePipeline202211Request> =
  s.object<OsisCreatePipeline202211Request>(
    {
      pipelineName: s.string(),
      minUnits: s.int(),
      maxUnits: s.int(),
      pipelineConfigurationBody: s.string(),
      logPublishingOptions: s.optional(s.lazy(() => logPublishingOptionsSchema)),
      vpcOptions: s.optional(s.lazy(() => vpcOptionsAmazonOpenSearchServiceOsisApiSchema)),
      bufferOptions: s.optional(s.lazy(() => bufferOptionsSchema)),
      encryptionAtRestOptions: s.optional(s.lazy(() => osisEncryptionAtRestOptionsSchema)),
      tags: s.optional(s.array(s.lazy(() => osisTagSchema))),
      pipelineRoleArn: s.optional(s.string()),
      _keysMap: {
        pipelineName: "PipelineName",
        minUnits: "MinUnits",
        maxUnits: "MaxUnits",
        pipelineConfigurationBody: "PipelineConfigurationBody",
        logPublishingOptions: "LogPublishingOptions",
        vpcOptions: "VpcOptions",
        bufferOptions: "BufferOptions",
        encryptionAtRestOptions: "EncryptionAtRestOptions",
        tags: "Tags",
        pipelineRoleArn: "PipelineRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
