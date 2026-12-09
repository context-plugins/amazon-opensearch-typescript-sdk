import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipelineEndpointConnectionSchema,
  type PipelineEndpointConnection,
} from "./pipeline-endpoint-connection.js";

export type ListPipelineEndpointConnectionsResponse = {
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Make the call again using the returned token to retrieve
   * the next page.
   */
  nextToken?: string;
  /** A list of pipeline endpoint connections. */
  pipelineEndpointConnections?: PipelineEndpointConnection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelineEndpointConnectionsResponseSchema: Schema<ListPipelineEndpointConnectionsResponse> =
  s.object<ListPipelineEndpointConnectionsResponse>(
    {
      nextToken: s.optional(s.string()),
      pipelineEndpointConnections: s.optional(s.array(s.lazy(() => pipelineEndpointConnectionSchema))),
      _keysMap: {
        nextToken: "NextToken",
        pipelineEndpointConnections: "PipelineEndpointConnections",
      },
    },
    { additionalProperties: s.json() },
  );
