import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RevokePipelineEndpointConnectionsResponse = {
  /**
   * The Amazon Resource Name (ARN) of the pipeline from which endpoint connections were revoked.
   */
  pipelineArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revokePipelineEndpointConnectionsResponseSchema: Schema<RevokePipelineEndpointConnectionsResponse> =
  s.object<RevokePipelineEndpointConnectionsResponse>(
    {
      pipelineArn: s.optional(s.string()),
      _keysMap: {
        pipelineArn: "PipelineArn",
      },
    },
    { additionalProperties: s.json() },
  );
