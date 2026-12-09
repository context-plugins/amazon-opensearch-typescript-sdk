import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipelineEndpointVpcOptions = {
  /** A list of subnet IDs where the pipeline endpoint network interfaces are created. */
  subnetIds?: string[];
  /** A list of security group IDs that control network access to the pipeline endpoint. */
  securityGroupIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineEndpointVpcOptionsSchema: Schema<PipelineEndpointVpcOptions> =
  s.object<PipelineEndpointVpcOptions>(
    {
      subnetIds: s.optional(s.array(s.string())),
      securityGroupIds: s.optional(s.array(s.string())),
      _keysMap: {
        subnetIds: "SubnetIds",
        securityGroupIds: "SecurityGroupIds",
      },
    },
    { additionalProperties: s.json() },
  );
