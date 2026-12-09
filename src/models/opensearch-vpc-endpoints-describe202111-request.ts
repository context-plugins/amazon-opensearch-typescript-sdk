import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchVpcEndpointsDescribe202111Request = {
  /** The unique identifiers of the endpoints to get information about. */
  vpcEndpointIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchVpcEndpointsDescribe202111RequestSchema: Schema<OpensearchVpcEndpointsDescribe202111Request> =
  s.object<OpensearchVpcEndpointsDescribe202111Request>(
    {
      vpcEndpointIds: s.array(s.string()),
      _keysMap: {
        vpcEndpointIds: "VpcEndpointIds",
      },
    },
    { additionalProperties: s.json() },
  );
