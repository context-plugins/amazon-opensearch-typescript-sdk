import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipelineEndpointVpcOptionsSchema,
  type PipelineEndpointVpcOptions,
} from "./pipeline-endpoint-vpc-options.js";

export type OsisCreatePipelineEndpoint202211Request = {
  /** The Amazon Resource Name (ARN) of the pipeline to create the endpoint for. */
  pipelineArn: string;
  vpcOptions: PipelineEndpointVpcOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisCreatePipelineEndpoint202211RequestSchema: Schema<OsisCreatePipelineEndpoint202211Request> =
  s.object<OsisCreatePipelineEndpoint202211Request>(
    {
      pipelineArn: s.string(),
      vpcOptions: pipelineEndpointVpcOptionsSchema,
      _keysMap: {
        pipelineArn: "PipelineArn",
        vpcOptions: "VpcOptions",
      },
    },
    { additionalProperties: s.json() },
  );
