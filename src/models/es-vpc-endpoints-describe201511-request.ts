import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsVpcEndpointsDescribe201511Request = {
  /** The unique identifiers of the endpoints to get information about. */
  vpcEndpointIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esVpcEndpointsDescribe201511RequestSchema: Schema<EsVpcEndpointsDescribe201511Request> =
  s.object<EsVpcEndpointsDescribe201511Request>(
    {
      vpcEndpointIds: s.array(s.string()),
      _keysMap: {
        vpcEndpointIds: "VpcEndpointIds",
      },
    },
    { additionalProperties: s.json() },
  );
