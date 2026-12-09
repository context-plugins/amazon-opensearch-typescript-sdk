import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointSchema, type VpcEndpoint } from "./vpc-endpoint.js";

export type UpdateVpcEndpointResponse = {
  vpcEndpoint: VpcEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVpcEndpointResponseSchema: Schema<UpdateVpcEndpointResponse> =
  s.object<UpdateVpcEndpointResponse>(
    {
      vpcEndpoint: vpcEndpointSchema,
      _keysMap: {
        vpcEndpoint: "VpcEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
