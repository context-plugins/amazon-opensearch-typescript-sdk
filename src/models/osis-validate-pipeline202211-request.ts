import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OsisValidatePipeline202211Request = {
  /**
   * The pipeline configuration in YAML format. The command accepts the pipeline configuration as a
   * string or within a .yaml file. If you provide the configuration as a string, each new line must
   * be escaped with \n.
   */
  pipelineConfigurationBody: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisValidatePipeline202211RequestSchema: Schema<OsisValidatePipeline202211Request> =
  s.object<OsisValidatePipeline202211Request>(
    {
      pipelineConfigurationBody: s.string(),
      _keysMap: {
        pipelineConfigurationBody: "PipelineConfigurationBody",
      },
    },
    { additionalProperties: s.json() },
  );
