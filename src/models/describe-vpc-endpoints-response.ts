import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointErrorSchema, type VpcEndpointError } from "./vpc-endpoint-error.js";
import { vpcEndpointSchema, type VpcEndpoint } from "./vpc-endpoint.js";

export type DescribeVpcEndpointsResponse = {
  /** Information about each requested VPC endpoint. */
  vpcEndpoints: VpcEndpoint[];
  /** Any errors associated with the request. */
  vpcEndpointErrors: VpcEndpointError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointsResponseSchema: Schema<DescribeVpcEndpointsResponse> =
  s.object<DescribeVpcEndpointsResponse>(
    {
      vpcEndpoints: s.array(s.lazy(() => vpcEndpointSchema)),
      vpcEndpointErrors: s.array(s.lazy(() => vpcEndpointErrorSchema)),
      _keysMap: {
        vpcEndpoints: "VpcEndpoints",
        vpcEndpointErrors: "VpcEndpointErrors",
      },
    },
    { additionalProperties: s.json() },
  );
