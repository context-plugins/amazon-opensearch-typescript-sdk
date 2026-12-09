import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bufferOptionsSchema, type BufferOptions } from "./buffer-options.js";
import { logPublishingOptionsSchema, type LogPublishingOptions } from "./log-publishing-options.js";
import {
  osisEncryptionAtRestOptionsSchema,
  type OsisEncryptionAtRestOptions,
} from "./osis-encryption-at-rest-options.js";

export type OsisUpdatePipeline202211Request = {
  /** The minimum pipeline capacity, in Ingestion Compute Units (ICUs). */
  minUnits?: number;
  /** The maximum pipeline capacity, in Ingestion Compute Units (ICUs) */
  maxUnits?: number;
  /**
   * The pipeline configuration in YAML format. The command accepts the pipeline configuration as a
   * string or within a .yaml file. If you provide the configuration as a string, each new line must
   * be escaped with \n.
   */
  pipelineConfigurationBody?: string;
  logPublishingOptions?: LogPublishingOptions;
  bufferOptions?: BufferOptions;
  encryptionAtRestOptions?: OsisEncryptionAtRestOptions;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that grants the pipeline permission to access
   * Amazon Web Services resources.
   */
  pipelineRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisUpdatePipeline202211RequestSchema: Schema<OsisUpdatePipeline202211Request> =
  s.object<OsisUpdatePipeline202211Request>(
    {
      minUnits: s.optional(s.int()),
      maxUnits: s.optional(s.int()),
      pipelineConfigurationBody: s.optional(s.string()),
      logPublishingOptions: s.optional(s.lazy(() => logPublishingOptionsSchema)),
      bufferOptions: s.optional(s.lazy(() => bufferOptionsSchema)),
      encryptionAtRestOptions: s.optional(s.lazy(() => osisEncryptionAtRestOptionsSchema)),
      pipelineRoleArn: s.optional(s.string()),
      _keysMap: {
        minUnits: "MinUnits",
        maxUnits: "MaxUnits",
        pipelineConfigurationBody: "PipelineConfigurationBody",
        logPublishingOptions: "LogPublishingOptions",
        bufferOptions: "BufferOptions",
        encryptionAtRestOptions: "EncryptionAtRestOptions",
        pipelineRoleArn: "PipelineRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
