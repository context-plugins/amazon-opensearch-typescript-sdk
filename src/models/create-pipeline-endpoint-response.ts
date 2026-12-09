import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCreatingAmazonOpenSearchServiceOsisApiSchema,
  type StatusCreatingAmazonOpenSearchServiceOsisApi,
} from "./status-creating-amazon-open-search-service-osis-api.js";

export type CreatePipelineEndpointResponse = {
  /** The Amazon Resource Name (ARN) of the pipeline associated with the endpoint. */
  pipelineArn?: string;
  /** The unique identifier of the pipeline endpoint. */
  endpointId?: string;
  /** The current status of the pipeline endpoint. */
  status?: StatusCreatingAmazonOpenSearchServiceOsisApi;
  /** The ID of the VPC where the pipeline endpoint was created. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPipelineEndpointResponseSchema: Schema<CreatePipelineEndpointResponse> =
  s.object<CreatePipelineEndpointResponse>(
    {
      pipelineArn: s.optional(s.string()),
      endpointId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusCreatingAmazonOpenSearchServiceOsisApiSchema)),
      vpcId: s.optional(s.string()),
      _keysMap: {
        pipelineArn: "PipelineArn",
        endpointId: "EndpointId",
        status: "Status",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
