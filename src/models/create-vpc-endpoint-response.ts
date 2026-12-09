import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointSchema, type VpcEndpoint } from "./vpc-endpoint.js";

export type CreateVpcEndpointResponse = {
  vpcEndpoint: VpcEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcEndpointResponseSchema: Schema<CreateVpcEndpointResponse> =
  s.object<CreateVpcEndpointResponse>(
    {
      vpcEndpoint: vpcEndpointSchema,
      _keysMap: {
        vpcEndpoint: "VpcEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
