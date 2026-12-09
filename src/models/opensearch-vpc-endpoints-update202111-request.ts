import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcOptionsSchema, type VpcOptions } from "./vpc-options.js";

export type OpensearchVpcEndpointsUpdate202111Request = {
  /** The unique identifier of the endpoint. */
  vpcEndpointId: string;
  vpcOptions: VpcOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchVpcEndpointsUpdate202111RequestSchema: Schema<OpensearchVpcEndpointsUpdate202111Request> =
  s.object<OpensearchVpcEndpointsUpdate202111Request>(
    {
      vpcEndpointId: s.string(),
      vpcOptions: vpcOptionsSchema,
      _keysMap: {
        vpcEndpointId: "VpcEndpointId",
        vpcOptions: "VpcOptions",
      },
    },
    { additionalProperties: s.json() },
  );
