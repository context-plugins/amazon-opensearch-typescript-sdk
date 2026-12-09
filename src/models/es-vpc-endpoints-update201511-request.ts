import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esVpcOptionsSchema, type EsVpcOptions } from "./es-vpc-options.js";

export type EsVpcEndpointsUpdate201511Request = {
  /** Unique identifier of the VPC endpoint to be updated. */
  vpcEndpointId: string;
  vpcOptions: EsVpcOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esVpcEndpointsUpdate201511RequestSchema: Schema<EsVpcEndpointsUpdate201511Request> =
  s.object<EsVpcEndpointsUpdate201511Request>(
    {
      vpcEndpointId: s.string(),
      vpcOptions: esVpcOptionsSchema,
      _keysMap: {
        vpcEndpointId: "VpcEndpointId",
        vpcOptions: "VpcOptions",
      },
    },
    { additionalProperties: s.json() },
  );
