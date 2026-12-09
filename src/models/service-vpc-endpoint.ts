import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceNameSchema, type ServiceName } from "./service-name.js";

export type ServiceVpcEndpoint = {
  /** The name of the service for which a VPC endpoint was created. */
  serviceName?: ServiceName;
  /** The unique identifier of the VPC endpoint that was created. */
  vpcEndpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceVpcEndpointSchema: Schema<ServiceVpcEndpoint> = s.object<ServiceVpcEndpoint>(
  {
    serviceName: s.optional(s.lazy(() => serviceNameSchema)),
    vpcEndpointId: s.optional(s.string()),
    _keysMap: {
      serviceName: "ServiceName",
      vpcEndpointId: "VpcEndpointId",
    },
  },
  { additionalProperties: s.json() },
);
