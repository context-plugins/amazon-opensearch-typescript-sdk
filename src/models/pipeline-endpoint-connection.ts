import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusPipelineEndpointConnectionSchema,
  type StatusPipelineEndpointConnection,
} from "./status-pipeline-endpoint-connection.js";

export type PipelineEndpointConnection = {
  /** The Amazon Resource Name (ARN) of the pipeline in the endpoint connection. */
  pipelineArn?: string;
  /** The unique identifier of the endpoint in the connection. */
  endpointId?: string;
  /** The current status of the pipeline endpoint connection. */
  status?: StatusPipelineEndpointConnection;
  /** The Amazon Web Services account ID that owns the VPC endpoint used in this connection. */
  vpcEndpointOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineEndpointConnectionSchema: Schema<PipelineEndpointConnection> =
  s.object<PipelineEndpointConnection>(
    {
      pipelineArn: s.optional(s.string()),
      endpointId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusPipelineEndpointConnectionSchema)),
      vpcEndpointOwner: s.optional(s.string()),
      _keysMap: {
        pipelineArn: "PipelineArn",
        endpointId: "EndpointId",
        status: "Status",
        vpcEndpointOwner: "VpcEndpointOwner",
      },
    },
    { additionalProperties: s.json() },
  );
