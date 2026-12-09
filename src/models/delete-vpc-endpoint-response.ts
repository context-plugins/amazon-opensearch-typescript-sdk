import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointSummarySchema, type VpcEndpointSummary } from "./vpc-endpoint-summary.js";

export type DeleteVpcEndpointResponse = {
  vpcEndpointSummary: VpcEndpointSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVpcEndpointResponseSchema: Schema<DeleteVpcEndpointResponse> =
  s.object<DeleteVpcEndpointResponse>(
    {
      vpcEndpointSummary: vpcEndpointSummarySchema,
      _keysMap: {
        vpcEndpointSummary: "VpcEndpointSummary",
      },
    },
    { additionalProperties: s.json() },
  );
