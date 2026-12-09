import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineEndpointSchema, type PipelineEndpoint } from "./pipeline-endpoint.js";

export type ListPipelineEndpointsResponse = {
  /**
   * When NextToken is returned, there are more results available. The value of NextToken is a
   * unique pagination token for each page. Make the call again using the returned token to retrieve
   * the next page.
   */
  nextToken?: string;
  /** A list of pipeline endpoints. */
  pipelineEndpoints?: PipelineEndpoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelineEndpointsResponseSchema: Schema<ListPipelineEndpointsResponse> =
  s.object<ListPipelineEndpointsResponse>(
    {
      nextToken: s.optional(s.string()),
      pipelineEndpoints: s.optional(s.array(s.lazy(() => pipelineEndpointSchema))),
      _keysMap: {
        nextToken: "NextToken",
        pipelineEndpoints: "PipelineEndpoints",
      },
    },
    { additionalProperties: s.json() },
  );
