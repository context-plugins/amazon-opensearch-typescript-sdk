import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OsisRevokePipelineEndpointConnections202211Request = {
  /** The Amazon Resource Name (ARN) of the pipeline from which to revoke endpoint connections. */
  pipelineArn: string;
  /** A list of endpoint IDs for which to revoke access to the pipeline. */
  endpointIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisRevokePipelineEndpointConnections202211RequestSchema: Schema<OsisRevokePipelineEndpointConnections202211Request> =
  s.object<OsisRevokePipelineEndpointConnections202211Request>(
    {
      pipelineArn: s.string(),
      endpointIds: s.array(s.string()),
      _keysMap: {
        pipelineArn: "PipelineArn",
        endpointIds: "EndpointIds",
      },
    },
    { additionalProperties: s.json() },
  );
