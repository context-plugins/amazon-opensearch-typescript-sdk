import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipelineEndpointVpcOptionsSchema,
  type PipelineEndpointVpcOptions,
} from "./pipeline-endpoint-vpc-options.js";
import {
  statusCreatingAmazonOpenSearchServiceOsisApiSchema,
  type StatusCreatingAmazonOpenSearchServiceOsisApi,
} from "./status-creating-amazon-open-search-service-osis-api.js";

export type PipelineEndpoint = {
  /** The Amazon Resource Name (ARN) of the pipeline associated with this endpoint. */
  pipelineArn?: string;
  /** The unique identifier for the pipeline endpoint. */
  endpointId?: string;
  /** The current status of the pipeline endpoint. */
  status?: StatusCreatingAmazonOpenSearchServiceOsisApi;
  /** The ID of the VPC where the pipeline endpoint is created. */
  vpcId?: string;
  vpcOptions?: PipelineEndpointVpcOptions;
  /** The URL used to ingest data to the pipeline through the VPC endpoint. */
  ingestEndpointUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineEndpointSchema: Schema<PipelineEndpoint> = s.object<PipelineEndpoint>(
  {
    pipelineArn: s.optional(s.string()),
    endpointId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusCreatingAmazonOpenSearchServiceOsisApiSchema)),
    vpcId: s.optional(s.string()),
    vpcOptions: s.optional(s.lazy(() => pipelineEndpointVpcOptionsSchema)),
    ingestEndpointUrl: s.optional(s.string()),
    _keysMap: {
      pipelineArn: "PipelineArn",
      endpointId: "EndpointId",
      status: "Status",
      vpcId: "VpcId",
      vpcOptions: "VpcOptions",
      ingestEndpointUrl: "IngestEndpointUrl",
    },
  },
  { additionalProperties: s.json() },
);
